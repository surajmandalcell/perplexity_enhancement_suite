import { AsyncLoaderRegistry } from "@/entrypoints/contexts/content-scripts/services/async-loaders";
import { colorSchemeStore } from "@/entrypoints/contexts/content-scripts/stores/color-scheme-store";
import { getSkin } from "@/entrypoints/core-plugins/custom-themes/themes/skins";
import { getThemeConfig } from "@/entrypoints/core-plugins/custom-themes/utils";
import { settingsStorage } from "@/entrypoints/core-plugins/custom-themes/settings";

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
      const { themeId } = await settingsStorage.getValue();

      if (!themeId) return;

      const skinId = (await getThemeConfig(themeId))?.skinId;

      if (!skinId || skinId === "none") {
        document.body.removeAttribute("data-cplx-skin");
        return;
      }

      document.body.setAttribute("data-cplx-skin", skinId);

      // Every skin's palette is built for one scheme. Applied over the other
      // one, the surfaces the skin does not touch stay the wrong colour, which
      // looks like the skin is broken rather than like a mismatch.
      const scheme = getSkin(skinId)?.scheme;

      if (scheme != null) {
        colorSchemeStore.getState().setColorScheme(scheme);
      }
    },
  });
}
