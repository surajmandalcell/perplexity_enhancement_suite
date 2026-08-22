import { AsyncLoaderRegistry } from "@/entrypoints/contexts/content-scripts/services/async-loaders";
import { colorSchemeStore } from "@/entrypoints/contexts/content-scripts/stores/color-scheme-store";
import { settingsStorage } from "@/entrypoints/core-plugins/custom-themes/settings";
import { getSkin } from "@/entrypoints/core-plugins/custom-themes/themes/skins";
import { getThemeConfig } from "@/entrypoints/core-plugins/custom-themes/utils";

declare module "@/entrypoints/contexts/content-scripts/services/async-loaders" {
  interface AsyncLoadersRegistry {
    "customTheme:skinAttribute": void;
  }
}

/**
 * Skin CSS is scoped to `body[data-cplx-skin="<id>"]`, so the attribute has to
 * be on the page before the rules mean anything.
 *
 * Scoping this way rather than emitting bare `body {}` rules keeps a skin from
 * leaking into a page the user has switched away from, and lets the rules sit
 * in the same stylesheet as everything else.
 */
export default function () {
  AsyncLoaderRegistry.register({
    id: "customTheme:skinAttribute",
    dependencies: [],
    loader: async () => {
      // The attribute has to follow the setting, or switching skins leaves the
      // previous one's rules matching until the page is reloaded.
      const apply = async () => {
        const { themeId } = await settingsStorage.getValue();

        const skinId = themeId
          ? (await getThemeConfig(themeId))?.skinId
          : undefined;

        if (!skinId || skinId === "none") {
          document.body.removeAttribute("data-cplx-skin");
          return;
        }

        document.body.setAttribute("data-cplx-skin", skinId);

        applyScheme(skinId);
      };

      await apply();

      settingsStorage.storageItem.watch(() => {
        void apply();
      });
    },
  });
}

function applyScheme(skinId: string) {
  const skin = getSkin(skinId);

      // A skin that ships both schemes follows the page instead of pinning it:
      // its dark block is keyed off html[data-color-scheme], so switching
      // Perplexity's own toggle switches the skin with it.
      //
      // A skin with only one palette still has to force it. Applied over the
      // other scheme, every surface the skin does not name stays the wrong
      // colour, which reads as a broken skin rather than a mismatch.
  if (skin?.darkPalette == null && skin?.scheme != null) {
    colorSchemeStore.getState().setColorScheme(skin.scheme);
  }
}
