import { SKINS } from "@/entrypoints/core-plugins/custom-themes/themes/skins";

type SkinPickerProps = {
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
};

/**
 * A skin restyles the whole page, so the picker shows the page tone and the
 * accent rather than a name and a radio. Two swatches is enough to tell them
 * apart at a glance, which a list of labels is not.
 */
export function SkinPicker({ value, disabled, onChange }: SkinPickerProps) {
  return (
    <div className="x:grid x:grid-cols-[repeat(auto-fill,minmax(min(100%,9.5rem),1fr))] x:gap-2">
      {SKINS.map((skin) => {
        const isActive = value === skin.id;

        return (
          <button
            key={skin.id}
            type="button"
            disabled={disabled}
            aria-pressed={isActive}
            className={cn(
              "x:flex x:flex-col x:gap-2 x:overflow-hidden x:rounded-xl x:p-2 x:text-left",
              "x:transition-[background-color,box-shadow] x:duration-150",
              isActive
                ? "x:bg-[rgb(59_130_246/0.06)] x:shadow-[0_0_0_1px_rgb(59_130_246/0.4)]"
                : "x:bg-card x:shadow-[var(--dw-shadow-card)] x:hover:bg-[rgb(0_0_0/0.02)]",
            )}
            onClick={() => onChange(skin.id)}
          >
            <span
              aria-hidden
              className="x:flex x:h-9 x:w-full x:overflow-hidden x:rounded-lg x:shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)]"
            >
              <span
                className="x:h-full x:flex-1"
                style={{ background: skin.swatch[0] }}
              />
              <span
                className="x:h-full x:w-1/3"
                style={{ background: skin.swatch[1] }}
              />
            </span>

            <span className="x:flex x:flex-col x:gap-0.5">
              <span className="x:text-[12.5px] x:font-medium">
                {skin.label}
              </span>
              <span className="x:text-[11px] x:leading-snug x:text-[var(--dw-text-tertiary)]">
                {skin.description}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
