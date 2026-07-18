/**
 * fusionTools/builtinTools.ts — server-executed tools injected into fusion
 * panel/judge calls: web_search, fetch_url, and (when a sandbox is configured)
 * read_file / list_dir / grep. All read-only; executor errors are returned as
 * JSON strings so the agentic loop can hand them back to the model instead of
 * failing the request.
 */
import fs from "fs";
import path from "path";
import { handleSearch } from "../../handlers/search.ts";
import {
  getSearchProvider,
  supportsSearchType,
  SEARCH_PROVIDERS,
} from "../../config/searchRegistry.ts";
import { resolveSandboxedPath, type ToolSandbox } from "./sandbox.ts";

type Json = Record<string, unknown>;

const MAX_FILE_BYTES = 100 * 1024;
const MAX_GREP_MATCHES = 200;
const MAX_GREP_FILES = 2000;
const MAX_DIR_ENTRIES = 500;
const FETCH_TIMEOUT_MS = 15_000;
const MAX_FETCH_BYTES = 50 * 1024;
const SKIP_DIRS = new Set(["node_modules", ".git", ".next", "dist", "build", ".venv"]);

export interface BuiltinToolsConfig {
  webSearch: boolean;
  fileTools: boolean;
  sandbox: ToolSandbox;
}

/** OpenAI-format tool definitions for the enabled built-ins. */
export function buildBuiltinToolDefs(config: BuiltinToolsConfig): Json[] {
  const defs: Json[] = [];
  if (config.webSearch) {
    defs.push(
      toolDef("web_search", "Search the live web. Returns titles, URLs and snippets.", {
        query: { type: "string", description: "The search query" },
      }),
      toolDef("fetch_url", "Fetch a public http(s) URL and return its text content (truncated).", {
        url: { type: "string", description: "Absolute http(s) URL" },
      })
    );
  }
  if (config.fileTools && config.sandbox.roots.length > 0) {
    const rootsNote = `Accessible roots: ${config.sandbox.roots.join(", ")}`;
    defs.push(
      toolDef("read_file", `Read a text file from the local codebase. ${rootsNote}`, {
        path: { type: "string", description: "File path (absolute or relative to a root)" },
      }),
      toolDef("list_dir", `List a directory in the local codebase. ${rootsNote}`, {
        path: { type: "string", description: "Directory path (absolute or relative to a root)" },
      }),
      toolDef(
        "grep",
        `Search file contents recursively with a regular expression. ${rootsNote}`,
        {
          pattern: { type: "string", description: "JavaScript regular expression" },
          path: { type: "string", description: "Directory or file to search (default: first root)" },
        },
        ["pattern"]
      )
    );
  }
  return defs;
}

export const BUILTIN_TOOL_NAMES = new Set([
  "web_search",
  "fetch_url",
  "read_file",
  "list_dir",
  "grep",
]);

function toolDef(name: string, description: string, props: Json, required?: string[]): Json {
  return {
    type: "function",
    function: {
      name,
      description,
      parameters: {
        type: "object",
        properties: props,
        required: required ?? Object.keys(props),
      },
    },
  };
}

function err(message: string): string {
  return JSON.stringify({ error: message });
}

/** Execute a built-in tool. Never throws — errors come back as JSON strings. */
export async function executeBuiltinTool(
  name: string,
  argsJson: string,
  config: BuiltinToolsConfig
): Promise<string> {
  let args: Json = {};
  try {
    const parsed = JSON.parse(argsJson || "{}");
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) args = parsed as Json;
  } catch {
    return err("Invalid JSON arguments");
  }

  try {
    switch (name) {
      case "web_search":
        return await runWebSearch(String(args.query ?? ""));
      case "fetch_url":
        return await runFetchUrl(String(args.url ?? ""));
      case "read_file":
        return runReadFile(config.sandbox, String(args.path ?? ""));
      case "list_dir":
        return runListDir(config.sandbox, String(args.path ?? ""));
      case "grep":
        return runGrep(config.sandbox, String(args.pattern ?? ""), args.path as string | undefined);
      default:
        return err(`Unknown tool: ${name}`);
    }
  } catch (e) {
    return err(e instanceof Error ? e.message : "Tool execution failed");
  }
}

// ── web_search ──────────────────────────────────────────────────────────────

async function runWebSearch(query: string): Promise<string> {
  if (!query.trim()) return err("query is required");

  // Mirror /v1/search auto-select in miniature: cheapest credentialed provider
  // first, fallback-only (free, keyless) providers last.
  const { getProviderCredentialsWithQuotaPreflight } = await import("@/sse/services/auth");
  const ordered = Object.values(SEARCH_PROVIDERS)
    .filter((p) => supportsSearchType(p, "web"))
    .sort((a, b) => Number(a.fallbackOnly === true) - Number(b.fallbackOnly === true) || a.costPerQuery - b.costPerQuery);

  for (const provider of ordered) {
    const cfg = getSearchProvider(provider.id);
    if (!cfg) continue;
    let credentials: Record<string, unknown> | null = await getProviderCredentialsWithQuotaPreflight(
      provider.id
    ).catch(() => null);
    if (credentials && (credentials as { allRateLimited?: boolean }).allRateLimited) credentials = null;
    if (!credentials) {
      if (cfg.authType === "none") credentials = {};
      else continue;
    }
    const result = await handleSearch({
      query,
      provider: provider.id,
      maxResults: Math.min(8, cfg.maxMaxResults ?? 8),
      searchType: "web",
      credentials,
      log: console,
    } as Parameters<typeof handleSearch>[0]).catch(() => null);
    if (result?.success && result.data) {
      const results = Array.isArray((result.data as Json).results)
        ? ((result.data as Json).results as Json[])
        : [];
      return JSON.stringify({
        provider: provider.id,
        results: results.slice(0, 8).map((r) => ({
          title: r.title,
          url: r.url,
          snippet: typeof r.snippet === "string" ? r.snippet.slice(0, 500) : r.snippet,
        })),
      });
    }
  }
  return err("No search provider available");
}

// ── fetch_url ───────────────────────────────────────────────────────────────

function isPrivateHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local")) return true;
  if (/^127\./.test(h) || h === "::1" || h === "0.0.0.0") return true;
  if (/^10\./.test(h) || /^192\.168\./.test(h) || /^169\.254\./.test(h)) return true;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(h)) return true;
  return false;
}

async function runFetchUrl(url: string): Promise<string> {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return err("Invalid URL");
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return err("Only http(s) URLs are allowed");
  }
  if (isPrivateHost(parsed.hostname)) return err("Private/internal hosts are not allowed");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    // Manual redirects so a public URL can't bounce us into a private host.
    let res = await fetch(parsed, { redirect: "manual", signal: controller.signal });
    let hops = 0;
    while (res.status >= 300 && res.status < 400 && hops < 3) {
      const loc = res.headers.get("location");
      if (!loc) break;
      const next = new URL(loc, parsed);
      if ((next.protocol !== "http:" && next.protocol !== "https:") || isPrivateHost(next.hostname)) {
        return err("Redirect to disallowed host");
      }
      res = await fetch(next, { redirect: "manual", signal: controller.signal });
      hops++;
    }
    if (!res.ok) return err(`HTTP ${res.status}`);
    const text = (await res.text()).slice(0, MAX_FETCH_BYTES);
    // Cheap HTML → text so pages don't waste the model's context on markup.
    const stripped = /<html[\s>]/i.test(text)
      ? text
          .replace(/<script[\s\S]*?<\/script>/gi, " ")
          .replace(/<style[\s\S]*?<\/style>/gi, " ")
          .replace(/<[^>]+>/g, " ")
          .replace(/\s{3,}/g, "\n")
      : text;
    return JSON.stringify({ url: parsed.href, content: stripped.slice(0, MAX_FETCH_BYTES) });
  } catch (e) {
    return err(e instanceof Error && e.name === "AbortError" ? "Fetch timed out" : "Fetch failed");
  } finally {
    clearTimeout(timer);
  }
}

// ── file tools ──────────────────────────────────────────────────────────────

function runReadFile(sandbox: ToolSandbox, requested: string): string {
  const real = resolveSandboxedPath(sandbox, requested);
  if (!real) return err("Path is outside the accessible roots or does not exist");
  const stat = fs.statSync(real);
  if (!stat.isFile()) return err("Not a file");
  const fd = fs.openSync(real, "r");
  try {
    const buf = Buffer.alloc(Math.min(stat.size, MAX_FILE_BYTES));
    fs.readSync(fd, buf, 0, buf.length, 0);
    const truncated = stat.size > MAX_FILE_BYTES;
    return JSON.stringify({ path: requested, truncated, content: buf.toString("utf8") });
  } finally {
    fs.closeSync(fd);
  }
}

function runListDir(sandbox: ToolSandbox, requested: string): string {
  const real = resolveSandboxedPath(sandbox, requested || ".");
  if (!real) return err("Path is outside the accessible roots or does not exist");
  if (!fs.statSync(real).isDirectory()) return err("Not a directory");
  const entries = fs
    .readdirSync(real, { withFileTypes: true })
    .slice(0, MAX_DIR_ENTRIES)
    .map((e) => (e.isDirectory() ? `${e.name}/` : e.name));
  return JSON.stringify({ path: requested, entries });
}

function runGrep(sandbox: ToolSandbox, pattern: string, requestedPath?: string): string {
  if (!pattern) return err("pattern is required");
  let re: RegExp;
  try {
    re = new RegExp(pattern);
  } catch {
    return err("Invalid regular expression");
  }
  const start = resolveSandboxedPath(sandbox, requestedPath || sandbox.roots[0] || ".");
  if (!start) return err("Path is outside the accessible roots or does not exist");

  const matches: Array<{ file: string; line: number; text: string }> = [];
  let filesScanned = 0;
  const walk = (dir: string) => {
    if (matches.length >= MAX_GREP_MATCHES || filesScanned >= MAX_GREP_FILES) return;
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (matches.length >= MAX_GREP_MATCHES || filesScanned >= MAX_GREP_FILES) return;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name)) walk(full);
      } else if (entry.isFile()) {
        filesScanned++;
        scanFile(full);
      }
    }
  };
  const scanFile = (file: string) => {
    let stat: fs.Stats;
    try {
      stat = fs.statSync(file);
    } catch {
      return;
    }
    if (stat.size > MAX_FILE_BYTES * 5) return;
    let content: string;
    try {
      content = fs.readFileSync(file, "utf8");
    } catch {
      return;
    }
    if (content.includes("\u0000")) return; // binary
    const lines = content.split("\n");
    for (let i = 0; i < lines.length && matches.length < MAX_GREP_MATCHES; i++) {
      if (re.test(lines[i])) {
        matches.push({ file, line: i + 1, text: lines[i].slice(0, 300) });
      }
    }
  };

  if (fs.statSync(start).isDirectory()) walk(start);
  else scanFile(start);
  return JSON.stringify({ pattern, matches });
}
