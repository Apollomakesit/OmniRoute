import { test } from "node:test";
import assert from "node:assert";
import { resolveKeyRoute } from "../../../src/shared/utils/keyRouteBinding";

test("no binding → client model unchanged", () => {
  const r = resolveKeyRoute("gpt-4o", { defaultRoute: null, modelRewrites: null });
  assert.deepEqual(r, { model: "gpt-4o", rewritten: false, reason: null });
});

test("null key / empty model → unchanged", () => {
  assert.equal(resolveKeyRoute("gpt-4o", null).rewritten, false);
  assert.equal(resolveKeyRoute("", { defaultRoute: "combo/x" }).model, "");
});

test("defaultRoute overrides every request", () => {
  const r = resolveKeyRoute("gpt-4o", { defaultRoute: "fusion-free" });
  assert.deepEqual(r, { model: "fusion-free", rewritten: true, reason: "default_route" });
});

test("defaultRoute equal to requested model is a no-op", () => {
  const r = resolveKeyRoute("fusion-free", { defaultRoute: "fusion-free" });
  assert.equal(r.rewritten, false);
});

test("exact rewrite beats defaultRoute", () => {
  const r = resolveKeyRoute("gpt-4o", {
    defaultRoute: "fusion-free",
    modelRewrites: { "gpt-4o": "routing-coding" },
  });
  assert.deepEqual(r, { model: "routing-coding", rewritten: true, reason: "rewrite" });
});

test("wildcard rewrite: longest literal match wins", () => {
  const key = {
    modelRewrites: { "claude-*": "routing-opus", "claude-sonnet-*": "routing-coding" },
  };
  assert.equal(resolveKeyRoute("claude-sonnet-5", key).model, "routing-coding");
  assert.equal(resolveKeyRoute("claude-opus-4-8", key).model, "routing-opus");
});

test("bare * catch-all matches everything", () => {
  const r = resolveKeyRoute("anything/at-all", { modelRewrites: { "*": "fusion-free" } });
  assert.equal(r.model, "fusion-free");
});

test("wildcard anchors: prefix pattern does not match mid-string", () => {
  const key = { modelRewrites: { "gpt-*": "x" } };
  assert.equal(resolveKeyRoute("my-gpt-4o", key).rewritten, false);
});

test("passthrough target keeps the client model despite defaultRoute", () => {
  const r = resolveKeyRoute("o3-mini", {
    defaultRoute: "fusion-free",
    modelRewrites: { "o3-*": "passthrough" },
  });
  assert.deepEqual(r, { model: "o3-mini", rewritten: false, reason: null });
});

test("non-matching rewrite falls through to defaultRoute", () => {
  const r = resolveKeyRoute("gemini-pro", {
    defaultRoute: "routing-gemini",
    modelRewrites: { "gpt-*": "x" },
  });
  assert.deepEqual(r, { model: "routing-gemini", rewritten: true, reason: "default_route" });
});
