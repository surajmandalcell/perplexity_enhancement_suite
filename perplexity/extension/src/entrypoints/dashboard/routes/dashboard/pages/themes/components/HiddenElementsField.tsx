import { Switch } from "@/components/ui/switch";
import {
  HIDEABLE_ELEMENTS,
  type HideableElementKey,
} from "@/entrypoints/core-plugins/custom-themes/themes/hideable-elements";

type HiddenElementsFieldProps = {
  value: string[];
  disabled?: boolean;
  onChange: (value: string[]) => void;
};

const KEYS = Object.keys(HIDEABLE_ELEMENTS) as HideableElementKey[];

export function HiddenElementsField({
  value,
  disabled,
  onChange,
}: HiddenElementsFieldProps) {
  const toggle = (key: HideableElementKey, hidden: boolean) => {
    onChange(hidden ? [...value, key] : value.filter((k) => k !== key));
  };

  return (
    <div className="x:divide-y x:divide-[rgb(0_0_0/0.06)] x:overflow-hidden x:rounded-xl x:bg-card x:px-3 x:shadow-[var(--dw-shadow-card)]">
      {KEYS.map((key) => {
        const element = HIDEABLE_ELEMENTS[key];

        return (
          <label
            key={key}
            className="x:flex x:cursor-pointer x:items-center x:justify-between x:gap-6 x:py-2.5"
          >
            <span className="x:flex x:min-w-0 x:flex-col x:gap-0.5">
              <span className="x:text-[13px] x:font-medium">
                {element.label}
              </span>
              <span className="x:text-[12px] x:text-[var(--dw-text-tertiary)]">
                {element.description}
              </span>
            </span>
            <Switch
              size="sm"
              disabled={disabled}
              aria-label={`Hide ${element.label}`}
              checked={value.includes(key)}
              onCheckedChange={({ checked }) => toggle(key, checked)}
            />
          </label>
        );
      })}
    </div>
  );
}
