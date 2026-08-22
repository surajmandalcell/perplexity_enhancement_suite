import { Switch } from "@/components/ui/switch";
import { registerSettingsUi } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-settings-uis/registry";
import { pplxLocalLanguageModels } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-language-models/defaults";
import { useSettings } from "@/plugins/force-model/settings";

function ForceModelPluginSettingsUi() {
  const { settings, update } = useSettings();

  return (
    <div className="x:flex x:flex-col x:gap-4">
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

      {settings.enabled && (
        <>
          <label className="x:flex x:flex-col x:gap-2">
            <span>Model</span>
            <select
              className="x:h-8 x:rounded-md x:px-2 x:shadow-[0_0_0_1px_var(--dw-border-default)]"
              value={settings.model}
              onChange={(event) => {
                const { value } = event.target;
                void update({
                  updateFn(prev) {
                    prev.model = value;
                  },
                });
              }}
            >
              {pplxLocalLanguageModels.search.map((model) => (
                <option key={model.code} value={model.code}>
                  {model.label}
                </option>
              ))}
            </select>
          </label>

          <Switch
            textLabel="Also force rewrites"
            checked={settings.includeRetries}
            onCheckedChange={({ checked }) => {
              void update({
                updateFn(prev) {
                  prev.includeRetries = checked;
                },
              });
            }}
          />
          <div className="x:text-[12px] x:text-muted-foreground">
            Off by default: a rewrite already carries the model you picked from
            its own menu.
          </div>
        </>
      )}
    </div>
  );
}

export default function Wrapper() {
  "use no memo";

  registerSettingsUi({
    pluginId: "forceModel",
    ui: <ForceModelPluginSettingsUi />,
  });
}
