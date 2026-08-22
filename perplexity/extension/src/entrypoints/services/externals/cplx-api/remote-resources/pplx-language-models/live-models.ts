import { z } from "zod";

import { ENDPOINTS } from "@/entrypoints/services/externals/pplx-api/endpoints";

/**
 * The model roster, fetched rather than shipped.
 *
 * `/rest/models/config/v2` is what the composer's own picker reads, so it is
 * the only list that cannot be wrong. The bundled defaults are a fallback for
 * a signed-out or offline load, and they will drift; this will not.
 *
 * Each search entry names up to two codes: `non_reasoning_model` for the plain
 * variant and `reasoning_model` for the thinking one. Some entries have only
 * one of the two, which is why both are nullable and why an entry with neither
 * is dropped.
 */
const SearchConfigEntrySchema = z.object({
  label: z.string(),
  description: z.string().nullish(),
  subscription_tier: z.string().nullish(),
  has_new_tag: z.boolean().nullish(),
  is_default: z.boolean().nullish(),
  non_reasoning_model: z.string().nullish(),
  reasoning_model: z.string().nullish(),
});

const ModelsConfigSchema = z.object({
  search_config: z.array(SearchConfigEntrySchema),
  default_models: z.record(z.string(), z.string()).nullish(),
});

export type LiveModel = {
  code: string;
  label: string;
  /** True when this code is the reasoning half of a pair. */
  isReasoning: boolean;
  /** "pro", "max", or whatever Perplexity introduces next. */
  tier?: string;
  isNew: boolean;
};

export async function fetchLiveSearchModels(): Promise<LiveModel[]> {
  const response = await fetch(ENDPOINTS.MODELS.CONFIG, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`models/config/v2 responded ${response.status}`);
  }

  // Passthrough on purpose: a new field Perplexity adds must not blank the
  // whole roster, which is what a strict schema did to the old command menu.
  const config = ModelsConfigSchema.parse(await response.json());

  return config.search_config.flatMap((entry): LiveModel[] => {
    const tier = entry.subscription_tier ?? undefined;
    const isNew = entry.has_new_tag ?? false;
    const models: LiveModel[] = [];

    if (entry.non_reasoning_model) {
      models.push({
        code: entry.non_reasoning_model,
        label: entry.label,
        isReasoning: false,
        tier,
        isNew,
      });
    }

    if (entry.reasoning_model) {
      models.push({
        code: entry.reasoning_model,
        label: `${entry.label} (thinking)`,
        isReasoning: true,
        tier,
        isNew,
      });
    }

    return models;
  });
}
