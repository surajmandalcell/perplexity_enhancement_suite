import { AsyncLoaderRegistry } from "@/entrypoints/contexts/content-scripts/services/async-loaders";
import { settingsStorage } from "@/entrypoints/core-plugins/custom-themes/settings";
import { generateThemeData } from "@/entrypoints/core-plugins/custom-themes/themes/utils";
import { getThemeConfig } from "@/entrypoints/core-plugins/custom-themes/utils";
import { InstantCssService } from "@/entrypoints/services/features/instant-css";
import { sendMessage } from "@/types/chrome-runtime-message";

declare module "@/entrypoints/contexts/content-scripts/services/async-loaders" {
  interface AsyncLoadersRegistry {
    "customTheme:instantCssSync": void;
  }
}

/** One id, so a theme change replaces the previous CSS instead of stacking. */
const INSTANT_CSS_ID = "custom-theme";

/**
 * Keeps the pre-paint copy of the active theme in step with the chosen one.
 *
 * The flash was structural, not a race worth tuning. The theme's stylesheet is
 * scoped to `body[data-cplx-skin="<id>"]`, and that attribute is written by an
 * async loader after a storage read, so the page always painted once in
 * Perplexity's own colours before the skin could apply. Injecting earlier does
 * not help while the selector still has to wait for an attribute.
 *
 * So the copy stored here is regenerated from the theme's config with the
 * attribute taken out of the selector. `chrome.scripting.insertCSS` puts it in
 * on `webNavigation.onCommitted`, which is before the first paint, and it
 * applies the moment it lands.
 *
 * It is regenerated rather than read off `theme.css` because that field holds
 * the scoped build, which is still the right one for the runtime path.
 *
 * Needs the optional webNavigation permission. Without it this does nothing
 * and `index.loader.ts` inserts the scoped stylesheet the ordinary way, which
 * is correct but flashes.
 */
export default function () {
  AsyncLoaderRegistry.register({
    id: "customTheme:instantCssSync",
    dependencies: ["store:pluginGuards"],
    loader: async ({ "store:pluginGuards": pluginGuardsStore }) => {
      if (
        !InstantCssService.hasPermissionsSync({
          grantedPermissions: pluginGuardsStore.grantedPermissions,
        })
      ) {
        return;
      }

      const tabId = await sendMessage("getTabId");

      const sync = async () => {
        const { themeId } = await settingsStorage.getValue();

        if (!themeId) {
          await InstantCssService.removeInstantCss({
            id: INSTANT_CSS_ID,
            tabId,
            css: "",
          });
          return;
        }

        const config = await getThemeConfig(themeId);

        if (config == null) return;

        await InstantCssService.registerInstantCss({
          id: INSTANT_CSS_ID,
          tabId,
          css: generateThemeData(config, { scopeless: true }).css,
          enabled: true,
        });
      };

      await sync();

      // A theme picked in the panel has to reach the next page load, not the
      // one after it.
      settingsStorage.storageItem.watch(() => {
        void sync();
      });
    },
  });
}
