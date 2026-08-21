import { Switch } from "@/components/ui/switch";
import { registerSettingsUi } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-settings-uis/registry";
import useSettings from "@/entrypoints/hooks/useSettings";
import { settingsStorage } from "@/entrypoints/services/features/production-dev-mode/settings";
import { useSettings as usePluginSettings } from "@/plugins/language-model-selector/settings";

function LanguageModelSelectorPluginSettingsUi() {
  const { settings, update } = usePluginSettings();
  const { settings: prodDevMode } = useSettings(settingsStorage);

  return (
    <div className="x:flex x:max-w-xl x:flex-col x:gap-4">
      <p className="x:text-[12px] x:leading-snug x:text-muted-foreground">
        Puts every model Perplexity exposes in one selector, on the query box
        and in a thread, and keeps the keyboard working through it.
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
      {settings.enabled && (
        <div className="x:flex x:flex-col x:gap-4">
          {prodDevMode.enabled && (
            <Switch
              textLabel="Spoof timezone"
              checked={settings.spoofTimezone}
              onCheckedChange={({ checked }) => {
                void update({
                  updateFn(prev) {
                    prev.spoofTimezone = checked;
                  },
                });
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default function Wrapper() {
  "use no memo";

  registerSettingsUi({
    pluginId: "queryBox:languageModelSelector",
    ui: <LanguageModelSelectorPluginSettingsUi />,
  });
}
