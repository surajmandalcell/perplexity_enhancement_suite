import { createListCollection } from "@ark-ui/react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import useSettings from "@/entrypoints/hooks/useSettings";
import {
  settingsStorage,
  UI_SCALES,
} from "@/entrypoints/services/features/ui-scale/settings";

const label = (scale: string) => `${scale}%`;

export default function UiScaleSelect() {
  const { settings: scale, update } = useSettings(settingsStorage);

  return (
    <Select
      collection={createListCollection({
        items: UI_SCALES.map(String),
        itemToString: label,
      })}
      value={[String(scale)]}
      onValueChange={({ value }) => {
        const next = Number(value[0]);
        if (!Number.isFinite(next)) return;

        void update({
          updateFn() {
            return next as typeof scale;
          },
        });
      }}
    >
      <SelectTrigger>{label(String(scale))}</SelectTrigger>
      <SelectContent>
        {UI_SCALES.map((option) => (
          <SelectItem key={option} item={String(option)}>
            {label(String(option))}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
