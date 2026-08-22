import { settingsStorage } from "@/entrypoints/core-plugins/custom-themes/settings";
import type { Theme } from "@/entrypoints/core-plugins/custom-themes/themes/theme.types";
import { toCss } from "@/entrypoints/dashboard/routes/dashboard/pages/themes/components/ThemeCard/Banner";
import useSettings from "@/entrypoints/hooks/useSettings";

type CompactThemeCardProps = {
  theme: Theme;
};

/**
 * A theme that only changes colour, at the size that decision deserves.
 *
 * These used to render at the same size as a full skin, so nine recolours and
 * two page rebuilds sat in one grid claiming to be the same kind of choice.
 * A palette is a swatch and a name; anything more is a card pretending the
 * change is bigger than it is.
 */
export default function CompactThemeCard({ theme }: CompactThemeCardProps) {
  const { settings, update } = useSettings(settingsStorage.storageItem);

  const isChosen = settings.themeId === theme.id;
  const [first, second] = theme.displayBannerColors;

  return (
    <button
      type="button"
      aria-pressed={isChosen}
      className={cn(
        "x:flex x:items-center x:gap-2.5 x:rounded-[10px] x:px-2.5 x:py-2 x:text-left",
        "x:transition-[background-color,box-shadow] x:duration-150",
        isChosen
          ? "x:bg-[rgb(59_130_246/0.06)] x:shadow-[0_0_0_1px_rgb(59_130_246/0.4)]"
          : "x:bg-background x:shadow-[0_0_0_1px_var(--dw-border-subtle)] x:hover:bg-[var(--dw-bg-subtle)]",
      )}
      onClick={() => {
        void update({
          updateFn(prev) {
            prev.themeId = theme.id;
          },
        });
      }}
    >
      <span
        aria-hidden
        className="x:flex x:size-6 x:shrink-0 x:overflow-hidden x:rounded-full x:shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)]"
      >
        <span
          className="x:h-full x:flex-1"
          style={{ background: first ? toCss(first) : "var(--muted)" }}
        />
        <span
          className="x:h-full x:flex-1"
          style={{ background: toCss(second ?? first ?? "var(--muted)") }}
        />
      </span>

      <span className="x:truncate x:text-[12.5px] x:font-medium">
        {theme.config.title}
      </span>
    </button>
  );
}
