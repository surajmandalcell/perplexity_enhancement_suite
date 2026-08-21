import complexityBlue from "@/entrypoints/core-plugins/custom-themes/themes/assets/complexity-blue.css?inline";
import shyMoment from "@/entrypoints/core-plugins/custom-themes/themes/assets/shy-moment.css?inline";
import complexityBase from "@/entrypoints/core-plugins/custom-themes/themes/assets/vibrant-base.css?inline";
import { SKINS } from "@/entrypoints/core-plugins/custom-themes/themes/skins";
import type { Theme } from "@/entrypoints/core-plugins/custom-themes/themes/theme.types";
import { generateThemeData } from "@/entrypoints/core-plugins/custom-themes/themes/utils";

export type BuiltInThemeId = string;

const ACCENT_THEMES: (Theme & { id: BuiltInThemeId })[] = [
  {
    id: "complexity",
    description: "Deep blue, built in",
    css: complexityBase + "\n" + complexityBlue,
    displayBannerColors: ["44.28% 0.131 255.75", "74.28% 0.131 255.75"],
    config: {
      title: "Signature Blue",
      fonts: {
        ui: "",
        mono: "",
      },
      accentColor: "",
      customCss: "",
      accentColorSelection: "built-in",
      builtInAccentColor: "cplx-blue",
      enhanceThreadTypography: true,
      hiddenElements: [],
      skinId: "none",
    },
  },
  {
    id: "complexity-shy-moment",
    description: "Soft purple, built in",
    css: complexityBase + "\n" + shyMoment,
    displayBannerColors: ["73.59% 0.141 285.60", "83.59% 0.113 285.60"],
    config: {
      title: "Shy Moment",
      fonts: {
        ui: "",
        mono: "",
      },
      accentColor: "",
      customCss: "",
      accentColorSelection: "built-in",
      builtInAccentColor: "cplx-shy-moment",
      enhanceThreadTypography: true,
      hiddenElements: [],
      skinId: "none",
    },
  },
];

/**
 * A skin was only reachable by creating a theme and opening the picker inside
 * the form, so ten of them shipped without ever appearing on the page that
 * lists themes. Each one is a theme in its own right, so it is registered as
 * one and applies in a single click.
 */
const SKIN_THEMES: (Theme & { id: BuiltInThemeId })[] = SKINS.filter(
  (skin) => skin.id !== "none",
).map((skin) => {
  const config = {
    title: skin.label,
    fonts: { ui: "", mono: "" },
    accentColor: "",
    customCss: "",
    accentColorSelection: "default" as const,
    builtInAccentColor: "cplx-blue" as const,
    enhanceThreadTypography: false,
    hiddenElements: [] as string[],
    skinId: skin.id,
  };

  return {
    id: `skin-${skin.id}`,
    description: skin.description,
    css: generateThemeData(config).css,
    // The picker's own swatch, so a card and its skin agree on colour.
    displayBannerColors: skin.swatch,
    config,
  };
});

export const BUILTIN_THEME_REGISTRY: (Theme & { id: BuiltInThemeId })[] = [
  ...ACCENT_THEMES,
  ...SKIN_THEMES,
];
