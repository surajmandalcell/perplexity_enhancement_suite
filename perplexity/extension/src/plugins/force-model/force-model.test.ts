import { describe, expect, it } from "vitest";

import { decideForcedModel } from "@/plugins/force-model/network-intercept-middlewares.loader";

const base = { enabled: true, model: "claude45sonnet", includeRetries: false };

describe("force model", () => {
  it("does nothing while switched off", () => {
    expect(
      decideForcedModel({
        settings: { ...base, enabled: false },
        querySource: "default",
      }),
    ).toEqual({ apply: false, reason: "disabled" });
  });

  it("does nothing without a model", () => {
    expect(
      decideForcedModel({ settings: { ...base, model: "" }, querySource: "default" }),
    ).toEqual({ apply: false, reason: "no-model" });
  });

  it("forces an ordinary query", () => {
    // The case that matters: a search arriving from the address bar, which is
    // where Perplexity falls back to Best despite its own stored preference.
    expect(
      decideForcedModel({ settings: base, querySource: "default" }),
    ).toEqual({ apply: true, model: "claude45sonnet" });
  });

  it("leaves a rewrite alone by default", () => {
    // A retry already carries the model picked from the rewrite menu, which is
    // the one moment the reader has said otherwise.
    expect(decideForcedModel({ settings: base, querySource: "retry" })).toEqual({
      apply: false,
      reason: "retry",
    });
  });

  it("forces a rewrite when asked to", () => {
    expect(
      decideForcedModel({
        settings: { ...base, includeRetries: true },
        querySource: "retry",
      }),
    ).toEqual({ apply: true, model: "claude45sonnet" });
  });

  it("forces when the source is absent", () => {
    expect(decideForcedModel({ settings: base, querySource: undefined })).toEqual(
      { apply: true, model: "claude45sonnet" },
    );
  });
});
