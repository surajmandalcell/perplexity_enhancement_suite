import { Switch } from "@/components/ui/switch";
import { registerSettingsUi } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-settings-uis/registry";
import { useSettings } from "@/plugins/_thread/better-rewrite-dropdown/settings";

function BetterThreadRewriteDropdownsPluginSettingsUi() {
  const { settings, update } = useSettings();

  return (
    <div className="x:flex x:max-w-xl x:flex-col x:gap-4">
      <p className="x:text-[12px] x:leading-snug x:text-muted-foreground">
        Replaces the rewrite menu on an answer with one that lists every model
        and every mode, instead of the short set Perplexity offers there.
      </p>
      <Switch
        textLabel="Enable"
        checked={settings.enabled}
        onCheckedChange={({ checked }) => {
          void update({
            updateFn(prev) {
              prev.enabled = checked;
            },
          });
        }}
      />
    </div>
  );
}

export default function Wrapper() {
  "use no memo";

  registerSettingsUi({
    pluginId: "thread:betterRewriteDropdowns",
    ui: <BetterThreadRewriteDropdownsPluginSettingsUi />,
  });
}
