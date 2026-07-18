/**
 * fusionTools/sandbox.ts — read-only filesystem sandbox for fusion built-in tools.
 *
 * File tools (read_file / list_dir / grep) are only injected when at least one
 * sandbox root is configured (per-combo `config.fusionTools.sandboxRoots`, or the
 * `OMNIROUTE_TOOL_SANDBOX_ROOTS` env fallback, path-delimiter separated). Every
 * path a model asks for is realpath-resolved and must stay inside a root —
 * blocks `..` traversal and symlink escapes. Errors never leak absolute paths
 * outside the roots.
 */
import fs from "fs";
import path from "path";

export interface ToolSandbox {
  roots: string[];
}

export function resolveSandboxRoots(configuredRoots?: unknown): ToolSandbox {
  const raw: string[] = [];
  if (Array.isArray(configuredRoots)) {
    for (const r of configuredRoots) {
      if (typeof r === "string" && r.trim() !== "") raw.push(r.trim());
    }
  }
  if (raw.length === 0) {
    const env = process.env.OMNIROUTE_TOOL_SANDBOX_ROOTS;
    if (env && env.trim() !== "") {
      raw.push(...env.split(path.delimiter).map((s) => s.trim()).filter(Boolean));
    }
  }

  const roots: string[] = [];
  for (const r of raw) {
    try {
      const real = fs.realpathSync(path.resolve(r));
      if (fs.statSync(real).isDirectory()) roots.push(real);
    } catch {
      // Nonexistent/unreadable root — skip silently; file tools stay off for it.
    }
  }
  return { roots };
}

/**
 * Resolve a model-supplied path against the sandbox. Returns the realpath when
 * it is inside a root, or null when denied (traversal, symlink escape, missing).
 */
export function resolveSandboxedPath(sandbox: ToolSandbox, requested: string): string | null {
  if (typeof requested !== "string" || requested.trim() === "") return null;
  const candidate = requested.trim();
  for (const root of sandbox.roots) {
    const resolved = path.resolve(
      path.isAbsolute(candidate) ? candidate : path.join(root, candidate)
    );
    let real: string;
    try {
      real = fs.realpathSync(resolved);
    } catch {
      continue;
    }
    if (real === root || real.startsWith(root + path.sep)) return real;
  }
  return null;
}
