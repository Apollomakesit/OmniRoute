/**
 * keyRouteBinding — per-key default route + model-rewrite resolution.
 *
 * Lets an operator change what a key's requests route to directly from the
 * dashboard (sub2api-style), without the client changing its `model` string.
 *
 * Precedence (first match wins):
 *   1. modelRewrites — exact match, then longest wildcard pattern ("*" matches
 *      any run of characters; a bare "*" is the catch-all). A target of
 *      "passthrough" keeps the client's model (escape hatch under defaultRoute).
 *   2. defaultRoute — when set, every request on the key routes there.
 *   3. Neither set / no match — client model unchanged.
 *
 * @module shared/utils/keyRouteBinding
 */

export interface KeyRouteBindingSource {
  defaultRoute?: string | null;
  modelRewrites?: Record<string, string> | null;
}

export interface KeyRouteResolution {
  model: string;
  rewritten: boolean;
  reason: "rewrite" | "default_route" | null;
}

const PASSTHROUGH_TARGET = "passthrough";

function wildcardMatches(pattern: string, model: string): boolean {
  if (!pattern.includes("*")) return pattern === model;
  const parts = pattern.split("*");
  let pos = 0;
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (part === "") continue;
    const idx = model.indexOf(part, pos);
    if (idx === -1) return false;
    // First segment must anchor at the start unless the pattern starts with "*".
    if (i === 0 && idx !== 0) return false;
    pos = idx + part.length;
  }
  // Last segment must anchor at the end unless the pattern ends with "*".
  const last = parts[parts.length - 1];
  if (last !== "" && !model.endsWith(last)) return false;
  return true;
}

/** Literal (non-*) character count — used to rank wildcard specificity. */
function literalLength(pattern: string): number {
  return pattern.replace(/\*/g, "").length;
}

export function resolveKeyRoute(
  requestedModel: string | null | undefined,
  key: KeyRouteBindingSource | null | undefined
): KeyRouteResolution {
  const model = typeof requestedModel === "string" ? requestedModel.trim() : "";
  const unchanged: KeyRouteResolution = { model, rewritten: false, reason: null };
  if (!key || !model) return unchanged;

  const rewrites = key.modelRewrites;
  if (rewrites && typeof rewrites === "object") {
    const exact = rewrites[model];
    if (typeof exact === "string" && exact.trim() !== "") {
      const target = exact.trim();
      if (target === PASSTHROUGH_TARGET) return unchanged;
      return { model: target, rewritten: target !== model, reason: "rewrite" };
    }

    let best: { pattern: string; target: string } | null = null;
    for (const [pattern, target] of Object.entries(rewrites)) {
      if (typeof target !== "string" || target.trim() === "") continue;
      if (!pattern.includes("*")) continue;
      if (!wildcardMatches(pattern, model)) continue;
      if (!best || literalLength(pattern) > literalLength(best.pattern)) {
        best = { pattern, target: target.trim() };
      }
    }
    if (best) {
      if (best.target === PASSTHROUGH_TARGET) return unchanged;
      return { model: best.target, rewritten: best.target !== model, reason: "rewrite" };
    }
  }

  const defaultRoute =
    typeof key.defaultRoute === "string" ? key.defaultRoute.trim() : "";
  if (defaultRoute !== "" && defaultRoute !== model) {
    return { model: defaultRoute, rewritten: true, reason: "default_route" };
  }

  return unchanged;
}
