import type { z } from "zod";

import { definePluginSettingsSchemas } from "@/entrypoints/services/plugins/defines";
import { PluginSettingsService } from "@/entrypoints/services/plugins/settings";
import usePluginSettings from "@/entrypoints/services/plugins/settings/usePluginSettings";
import {
  SIDEBAR_CUSTOMIZER_FALLBACK,
  SidebarCustomizerSettingsSchema,
} from "@/plugins/sidebar-customizer/schema";

export type { Favourite } from "@/plugins/sidebar-customizer/schema";

export const settingsSchemas = definePluginSettingsSchemas({
  1: {
    schema: SidebarCustomizerSettingsSchema,
    fallback: SIDEBAR_CUSTOMIZER_FALLBACK,
  },
});

export type Settings = z.infer<typeof SidebarCustomizerSettingsSchema>;

export const settingsStorage = new PluginSettingsService<Settings>({
  id: "sidebarCustomizer",
  settingsSchemas,
});

export function useSettings() {
  return usePluginSettings(settingsStorage);
}
