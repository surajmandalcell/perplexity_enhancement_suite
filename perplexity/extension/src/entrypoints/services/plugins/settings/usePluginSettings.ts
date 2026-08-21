import useSettingsBase, {
  extensionSettingsQueries,
} from "@/entrypoints/hooks/useSettingsBase";
import type { PluginSettingsService } from "@/entrypoints/services/plugins/settings";
import {
  getPluginSettingsStorage,
  getPluginPublicDependents,
} from "@/entrypoints/services/plugins/utils";

export default function usePluginSettings<TValue>(
  settingsStorage: PluginSettingsService<TValue>,
  {
    /**
     * Whether this caller may flip `enabled`. Only the settings dashboard
     * should: a plugin turning itself on or off from its own runtime is a bug
     * that is painful to track down, so it fails loudly instead.
     */
    allowToggleEnabled = false,
  }: { allowToggleEnabled?: boolean } = {},
) {
  return useSettingsBase({
    storage: settingsStorage.storageItem,
    validatePatches: (patches) => {
      if (allowToggleEnabled) return;

      const modifyEnabled = patches.find(
        (patch) => patch.op === "replace" && patch.path[0] === "enabled",
      );

      invariant(
        modifyEnabled == null,
        `[usePluginSettings] \`${settingsStorage.id}\` Modifying \`enabled\` is only allowed from the settings dashboard`,
      );
    },
    onSettled: (queryClient) => {
      const dependentPlugins = getPluginPublicDependents(settingsStorage.id);

      for (const dependentPluginId of dependentPlugins) {
        const storage = getPluginSettingsStorage(dependentPluginId).storageItem;

        void queryClient.invalidateQueries({
          queryKey: extensionSettingsQueries.settings.details({
            storage,
            key: storage.key,
          }).queryKey,
        });
      }
    },
  });
}
