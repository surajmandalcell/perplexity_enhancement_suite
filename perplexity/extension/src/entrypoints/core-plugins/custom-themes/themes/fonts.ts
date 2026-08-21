/**
 * Fonts offered in the theme editor.
 *
 * Every entry resolves without a network request. The theme editor used to be
 * a free-text box with "make sure entered fonts are installed on your system",
 * which pushed the failure onto the user and failed silently when they guessed
 * wrong. A curated list of faces that actually ship with macOS, Windows or
 * Linux cannot miss, and the free-text option is still there for anyone who
 * has something else installed.
 */
export type FontOption = {
  /** Written into the CSS custom property. */
  value: string;
  label: string;
  /** Rendered in the picker so the choice is visible before applying. */
  preview: string;
};

export const UI_FONTS: FontOption[] = [
  { value: "", label: "Perplexity default", preview: "inherit" },
  {
    value: "-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
    label: "System",
    preview: "-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
  },
  { value: "Inter", label: "Inter", preview: "Inter, sans-serif" },
  {
    value: "SF Pro Text",
    label: "SF Pro",
    preview: "SF Pro Text, -apple-system, sans-serif",
  },
  { value: "Segoe UI", label: "Segoe UI", preview: "Segoe UI, sans-serif" },
  { value: "Roboto", label: "Roboto", preview: "Roboto, sans-serif" },
  { value: "Helvetica Neue", label: "Helvetica Neue", preview: "Helvetica Neue, sans-serif" },
  { value: "Georgia", label: "Georgia (serif)", preview: "Georgia, serif" },
  {
    value: "Iowan Old Style",
    label: "Iowan Old Style (serif)",
    preview: "Iowan Old Style, Georgia, serif",
  },
  {
    value: "Charter",
    label: "Charter (serif)",
    preview: "Charter, Georgia, serif",
  },
];

export const MONO_FONTS: FontOption[] = [
  { value: "", label: "Perplexity default", preview: "inherit" },
  {
    value: "ui-monospace, SFMono-Regular, Menlo, monospace",
    label: "System mono",
    preview: "ui-monospace, SFMono-Regular, Menlo, monospace",
  },
  { value: "SF Mono", label: "SF Mono", preview: "SF Mono, ui-monospace, monospace" },
  { value: "Menlo", label: "Menlo", preview: "Menlo, monospace" },
  { value: "Consolas", label: "Consolas", preview: "Consolas, monospace" },
  {
    value: "JetBrains Mono",
    label: "JetBrains Mono",
    preview: "JetBrains Mono, monospace",
  },
  { value: "Fira Code", label: "Fira Code", preview: "Fira Code, monospace" },
  {
    value: "Cascadia Code",
    label: "Cascadia Code",
    preview: "Cascadia Code, monospace",
  },
];
