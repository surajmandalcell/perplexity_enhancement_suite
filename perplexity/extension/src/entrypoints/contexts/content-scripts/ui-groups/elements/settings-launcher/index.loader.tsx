import { lazily } from "react-lazily";

import { csUiMount } from "@/entrypoints/contexts/content-scripts/ui-groups/_root/CsUiRoot";

const { default: SettingsLauncher } = lazily(
  () =>
    import("@/entrypoints/contexts/content-scripts/ui-groups/elements/settings-launcher/SettingsLauncher"),
);

export default function () {
  csUiMount({
    id: "uiGroup:settingsLauncher",
    component: <SettingsLauncher />,
  });
}
