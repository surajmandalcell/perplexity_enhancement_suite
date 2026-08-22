import { afterEach, describe, expect, it, vi } from "vitest";

import { fetchLiveSearchModels } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-language-models/live-models";

/** Trimmed from a real /rest/models/config/v2 response. */
const RESPONSE = {
  search_config: [
    {
      label: "Sonar 2",
      description: "Perplexity's latest in-house model.",
      subscription_tier: "pro",
      has_new_tag: false,
      is_default: false,
      non_reasoning_model: "experimental",
      reasoning_model: null,
    },
    {
      label: "GPT-5.6 Terra",
      subscription_tier: "pro",
      has_new_tag: false,
      non_reasoning_model: "gpt56_terra",
      reasoning_model: "gpt56_terra_thinking",
    },
    {
      label: "Kimi K3",
      subscription_tier: "pro",
      has_new_tag: false,
      non_reasoning_model: null,
      reasoning_model: "kimik3thinking",
    },
    {
      label: "Claude Opus 5",
      subscription_tier: "max",
      has_new_tag: true,
      non_reasoning_model: "claude50opus",
      reasoning_model: "claude50opusthinking",
    },
  ],
  default_models: { search: "pplx_pro" },
  // A field this code has never seen must not blank the roster.
  something_new_perplexity_added: { nested: true },
};

const mockFetch = (body: unknown, ok = true, status = 200) =>
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ ok, status, json: async () => body }),
  );

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("live search models", () => {
  it("splits each entry into its plain and thinking codes", async () => {
    mockFetch(RESPONSE);

    const models = await fetchLiveSearchModels();

    expect(models.map((m) => m.code)).toEqual([
      "experimental",
      "gpt56_terra",
      "gpt56_terra_thinking",
      "kimik3thinking",
      "claude50opus",
      "claude50opusthinking",
    ]);
  });

  it("labels the thinking half distinctly", async () => {
    mockFetch(RESPONSE);

    const models = await fetchLiveSearchModels();
    const thinking = models.find((m) => m.code === "gpt56_terra_thinking");

    expect(thinking?.label).toBe("GPT-5.6 Terra (thinking)");
    expect(thinking?.isReasoning).toBe(true);
  });

  it("drops nothing when an entry has only one of the two codes", async () => {
    mockFetch(RESPONSE);

    const models = await fetchLiveSearchModels();

    expect(models.filter((m) => m.label.startsWith("Kimi"))).toHaveLength(1);
    expect(models.filter((m) => m.label.startsWith("Sonar"))).toHaveLength(1);
  });

  it("carries the tier and the new flag", async () => {
    mockFetch(RESPONSE);

    const models = await fetchLiveSearchModels();
    const opus = models.find((m) => m.code === "claude50opus");

    expect(opus?.tier).toBe("max");
    expect(opus?.isNew).toBe(true);
  });

  it("survives a field Perplexity adds later", async () => {
    // A strict schema here is what blanked the old command menu's list on one
    // renamed field.
    mockFetch(RESPONSE);

    await expect(fetchLiveSearchModels()).resolves.toHaveLength(6);
  });

  it("throws rather than returning an empty roster on an error", async () => {
    mockFetch(null, false, 401);

    await expect(fetchLiveSearchModels()).rejects.toThrow("401");
  });
});
