import { AsyncLoaderRegistry } from "@/entrypoints/contexts/content-scripts/services/async-loaders";
import { settingsStorage } from "@/entrypoints/core-plugins/custom-themes/settings";
import { getThemeCss } from "@/entrypoints/core-plugins/custom-themes/utils";
import { InstantCssService } from "@/entrypoints/services/features/instant-css";
import { insertCss } from "@/utils/dom-utils/generics";

declare module "@/entrypoints/contexts/content-scripts/services/async-loaders" {
  interface AsyncLoadersRegistry {
    "customTheme:inlineLoader": void;
  }
}

export default function () {
  AsyncLoaderRegistry.register({
    id: "customTheme:inlineLoader",
    dependencies: ["store:pluginGuards"],
    loader: async ({ "store:pluginGuards": pluginGuardsStore }) => {
      if (
        InstantCssService.hasPermissionsSync({
          grantedPermissions: pluginGuardsStore.grantedPermissions,
        })
      )
        return;

      /*
       * Re-runs on every change, not just at boot.
       *
       * Picking a theme used to write the setting and stop there, so the page
       * kept the previous one until it was reloaded. `insertCss` replaces by
       * id, so re-running is all it takes.
       */
      const apply = async () => {
        const { themeId } = await settingsStorage.getValue();

        insertCss({
          id: "custom-theme",
          css: themeId.length === 0 ? "" : await getThemeCss(themeId),
        });
      };

      await apply();

      settingsStorage.storageItem.watch(() => {
        void apply();
      });
    },
  });
}
