import { useQuery } from "@tanstack/react-query";

import { Switch } from "@/components/ui/switch";
import { registerSettingsUi } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-settings-uis/registry";
import { pplxLocalLanguageModels } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-language-models/defaults";
import { fetchLiveSearchModels } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-language-models/live-models";
import { useSettings } from "@/plugins/force-model/settings";

function ForceModelPluginSettingsUi() {
  const { settings, update } = useSettings();

  /*
   * The roster comes from Perplexity, not from this repo.
   *
   * /rest/models/config/v2 is the same call the composer's own picker makes,
   * so it cannot be out of date. The bundled list is the fallback for a
   * signed-out or offline panel, and it will drift: when this was written,
   * every one of the 28 codes previously hardcoded here had already been
   * retired.
   */
  const { data: liveModels, isError } = useQuery({
    queryKey: ["pplxApi", "searchModels"],
    queryFn: fetchLiveSearchModels,
    staleTime: ms("1h"),
    retry: 1,
  });

  const models =
    liveModels ??
    pplxLocalLanguageModels.search.map((model) => ({
      code: model.code,
      label: model.label,
      tier: "isMax" in model ? "max" : undefined,
    }));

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
              {models.map((model) => (
                <option key={model.code} value={model.code}>
                  {model.label}
                  {model.tier === "max" ? " (Max)" : ""}
                </option>
              ))}
            </select>
          </label>

          {isError && (
            <div className="x:text-[12px] x:text-caution">
              Could not read Perplexity&apos;s model list, so this is the bundled
              one and may be out of date. Sign in and reopen to refresh it.
            </div>
          )}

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
