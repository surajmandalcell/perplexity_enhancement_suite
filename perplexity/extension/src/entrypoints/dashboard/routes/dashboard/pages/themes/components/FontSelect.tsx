import type { FontOption } from "@/entrypoints/core-plugins/custom-themes/themes/fonts";

type FontSelectProps = {
  id: string;
  value: string;
  options: FontOption[];
  disabled?: boolean;
  onChange: (value: string) => void;
};

const CUSTOM = "__custom__";

/**
 * A list of faces that are actually installed, plus an escape hatch.
 *
 * The previous control was a free-text box captioned "make sure entered fonts
 * are installed on your system", which silently did nothing when the guess was
 * wrong. Each option renders in its own face, so the choice is visible before
 * it is applied.
 */
export function FontSelect({
  id,
  value,
  options,
  disabled,
  onChange,
}: FontSelectProps) {
  const isPreset = options.some((option) => option.value === value);
  const [isCustom, setIsCustom] = useState(!isPreset && value !== "");

  return (
    <div className="x:flex x:flex-col x:gap-1.5">
      <select
        id={id}
        disabled={disabled}
        value={isCustom ? CUSTOM : value}
        onChange={(e) => {
          if (e.target.value === CUSTOM) {
            setIsCustom(true);
            return;
          }

          setIsCustom(false);
          onChange(e.target.value);
        }}
        className="x:h-8 x:w-full x:cursor-pointer x:rounded-[10px] x:bg-card x:px-2.5 x:text-[13px] x:shadow-[0_0_0_1px_rgb(0_0_0/0.08)]"
      >
        {options.map((option) => (
          <option
            key={option.value || "default"}
            value={option.value}
            style={{ fontFamily: option.preview }}
          >
            {option.label}
          </option>
        ))}
        <option value={CUSTOM}>Something else…</option>
      </select>

      {isCustom && (
        <input
          className="x:h-8 x:w-full x:rounded-[10px] x:bg-card x:px-2.5 x:font-mono x:text-[12px] x:shadow-[0_0_0_1px_rgb(0_0_0/0.08)]"
          placeholder="Exact font name, as installed"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {value !== "" && (
        <span
          className="x:truncate x:text-[12px] x:text-[var(--dw-text-tertiary)]"
          style={{ fontFamily: value }}
        >
          The quick brown fox jumps over the lazy dog
        </span>
      )}
    </div>
  );
}
