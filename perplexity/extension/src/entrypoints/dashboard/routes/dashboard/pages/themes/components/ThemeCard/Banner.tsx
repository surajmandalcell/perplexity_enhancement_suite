import { Badge } from "@/components/ui/badge";
import {
  cometColors,
  cplxColors,
} from "@/entrypoints/core-plugins/custom-themes/themes/built-in-colors";
import type { Theme } from "@/entrypoints/core-plugins/custom-themes/themes/theme.types";

import SkinPreview from "@/entrypoints/dashboard/routes/dashboard/pages/themes/components/SkinPreview";

import TablerPaletteFilled from "~icons/tabler/palette-filled";

type ThemeCardBannerProps = {
  theme: Theme;
};

export default function ThemeCardBanner({ theme }: ThemeCardBannerProps) {
  const skinId = theme.config.skinId;

  // A skin restyles the whole page, so two colour blocks said almost nothing
  // about it. The preview shows the layout it actually produces, in both
  // schemes, drawn from the same palette the skin applies.
  if (skinId && skinId !== "none") {
    return (
      <div className="x:flex x:size-full">
        <SkinPane skinId={skinId} scheme="light" />
        <SkinPane skinId={skinId} scheme="dark" />
      </div>
    );
  }

  const accent = getBannerColors(theme);
  // A skin has no accent pair; its two swatches are the page ground and the
  // accent it paints on top, so they get no Light/Dark labels.
  const swatches = accent ?? theme.displayBannerColors;

  return (
    <div className="x:size-full x:transition-transform x:duration-500">
      {swatches.length ? (
        <ColorBanner colors={swatches} labelled={accent != null} />
      ) : (
        <DefaultBanner />
      )}
    </div>
  );
}

/**
 * Accent pairs are stored as bare oklch components ("44% 0.13 255"), skins as
 * ordinary CSS colours. Only the former needs wrapping.
 */
export function toCss(color: string): string {
  return /^[\d.]+%/.test(color.trim()) ? `oklch(${color})` : color;
}

/** One scheme of a skin, labelled, so the pair reads as two states. */
function SkinPane({
  skinId,
  scheme,
}: {
  skinId: string;
  scheme: "light" | "dark";
}) {
  return (
    <div className="x:relative x:min-w-0 x:flex-1">
      <SkinPreview skinId={skinId} scheme={scheme} />
      <span
        className={cn(
          // Bottom left: the top left of the preview is the skin's own mark.
          "x:absolute x:bottom-1 x:left-1.5 x:text-[8.5px] x:tracking-wide",
          "x:font-medium x:uppercase",
          scheme === "light" ? "x:text-black/35" : "x:text-white/40",
        )}
      >
        {scheme}
      </span>
    </div>
  );
}

function getBannerColors(theme: Theme): string[] | null {
  const selection = theme.config.accentColorSelection;

  if (selection === "built-in") {
    const color = [...cplxColors, ...cometColors].find(
      (c) => c.value === theme.config.builtInAccentColor,
    );

    if (!color) return null;

    return [color.color.light.super200, color.color.dark.super200];
  }

  if (selection === "custom") {
    return theme.displayBannerColors;
  }

  return null;
}

function ColorBanner({
  colors,
  labelled,
}: {
  colors: string[];
  labelled: boolean;
}) {
  return (
    <div className="x:relative x:flex x:size-full">
      {colors.map((color, index) => (
        <div key={index} className="x:relative x:size-full">
          <div
            className="x:size-full"
            style={{ backgroundColor: toCss(color) }}
          />
          {labelled && (
            <Badge
              className={cn(
                "x:absolute x:top-1/2 x:-translate-y-1/2 x:bg-background/50 x:text-foreground",
                index === 0 ? "x:right-2" : "x:left-2",
              )}
            >
              {index === 0 ? "Light" : "Dark"}
            </Badge>
          )}
        </div>
      ))}
    </div>
  );
}

function DefaultBanner() {
  return (
    <div className="x:flex x:size-full x:items-center x:justify-center x:border-b x:border-border/50 x:text-muted-foreground">
      <TablerPaletteFilled className="x:size-10" />
    </div>
  );
}
