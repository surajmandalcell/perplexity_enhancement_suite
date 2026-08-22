import { z } from "zod";

import { definePluginSettingsSchemas } from "@/entrypoints/services/plugins/defines";
import { PluginSettingsService } from "@/entrypoints/services/plugins/settings";
import usePluginSettings from "@/entrypoints/services/plugins/settings/usePluginSettings";

export const settingsSchemas = definePluginSettingsSchemas({
  1: {
    schema: z.object({
      enabled: z.boolean(),
      /**
       * A model code from Perplexity's own search roster, which the picker
       * reads from /rest/models/config/v2 rather than from this repo.
       */
      model: z.string(),
      /**
       * Rewriting a retry would override the model the reader just picked from
       * the rewrite menu, which is the one moment they have said otherwise.
       */
      includeRetries: z.boolean(),
    }),
    fallback: {
      enabled: false,
      // Current pro-tier code, checked against the live roster. The picker
      // overwrites it the moment anyone opens it; this only decides what an
      // untouched install would send.
      model: "claude50sonnet",
      includeRetries: false,
    },
  },
});

export type Settings = z.infer<(typeof settingsSchemas)[1]["schema"]>;

export const settingsStorage = new PluginSettingsService<Settings>({
  id: "forceModel",
  settingsSchemas,
});

export function useSettings() {
  return usePluginSettings(settingsStorage);
}
