import { z } from "zod";

import { definePluginSettingsSchemas } from "@/entrypoints/services/plugins/defines";
import { PluginSettingsService } from "@/entrypoints/services/plugins/settings";
import usePluginSettings from "@/entrypoints/services/plugins/settings/usePluginSettings";

export const settingsSchemas = definePluginSettingsSchemas({
  1: {
    schema: z.object({
      enabled: z.boolean(),
      /** A model code from the search list, e.g. "claude45sonnet". */
      model: z.string(),
      /**
       * Rewriting a retry would override the model the reader just picked from
       * the rewrite menu, which is the one moment they have said otherwise.
       */
      includeRetries: z.boolean(),
    }),
    fallback: {
      enabled: false,
      model: "claude45sonnet",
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
