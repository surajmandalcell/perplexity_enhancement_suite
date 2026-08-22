import { z } from "zod";

import { DEFAULT_ORDER } from "@/plugins/sidebar-customizer/entries";

/**
 * Kept apart from settings.ts so it can be tested on its own. Importing
 * settings.ts constructs a PluginSettingsService, which pulls in the whole
 * plugin registry and does not stand up outside a browser.
 */
export const FavouriteSchema = z.object({
  href: z.string(),
  title: z.string(),
});

export type Favourite = z.infer<typeof FavouriteSchema>;

export const SidebarCustomizerSettingsSchema = z.object({
  enabled: z.boolean(),
  /** Entry keys, top to bottom. Unknown keys are ignored on read. */
  order: z.array(z.string()),
  /** Entry keys the reader has switched off. */
  hidden: z.array(z.string()),
  /** Pinned threads, newest first. */
  favourites: z.array(FavouriteSchema),
});

export const SIDEBAR_CUSTOMIZER_FALLBACK = {
  enabled: false,
  order: DEFAULT_ORDER,
  hidden: [] as string[],
  favourites: [] as Favourite[],
};
