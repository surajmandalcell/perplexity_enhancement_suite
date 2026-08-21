import { storage } from "@wxt-dev/storage";

/**
 * The panel's own zoom, applied on top of the correction that cancels the host
 * page out. 100% means the design's own size, not Perplexity's.
 */
export const UI_SCALES = [80, 90, 100, 110, 125, 150] as const;

export type UiScale = (typeof UI_SCALES)[number];

export const DEFAULT_UI_SCALE: UiScale = 100;

export const settingsStorage = storage.defineItem<UiScale>(
  "local:misc:uiScale",
  { fallback: DEFAULT_UI_SCALE },
);
