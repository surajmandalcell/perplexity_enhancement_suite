import PluginDashboardMetaConsts from "@/entrypoints/services/plugins/dashboard-meta";
import type { PluginCategoryKey } from "@/entrypoints/services/plugins/dashboard-meta/types";
import type {
  PluginId,
  PluginManifestExports,
} from "@/entrypoints/services/plugins/types";
import { getPluginManifest } from "@/entrypoints/services/plugins/utils";

type Options = {
  filteredPluginIds: PluginId[];
  /**
   * Show each plugin once, under a single heading.
   *
   * A plugin declares every category it belongs to, and most featured ones
   * also sit under a utility heading, so the same card rendered twice on one
   * screen. The rendering paths want this; the chip counts do not, since a
   * category whose plugins were all claimed by Featured would lose its chip
   * and become unreachable.
   */
  dedupe?: boolean;
  /**
   * Categories the reader has asked for. A deduped plugin lands in one of
   * these when it can, so filtering to Thread Utilities still shows a plugin
   * that also happens to be featured.
   */
  preferCategories?: PluginCategoryKey[];
};

export function useFilteredPluginCategories({
  filteredPluginIds,
  dedupe = false,
  preferCategories = [],
}: Options) {
  "use memo";

  const pluginsByCat = Object.keys(PluginDashboardMetaConsts.categories).reduce<
    Record<string, PluginId[]>
  >((acc, category) => {
    acc[category] = [];
    return acc;
  }, {});

  for (const pluginId of filteredPluginIds) {
    const plugin = getPluginManifest(pluginId) as PluginManifestExports;
    const categories = plugin.dashboardMeta?.categories ?? [];

    if (!dedupe) {
      for (const category of categories) {
        pluginsByCat[category] = pluginsByCat[category] || [];
        pluginsByCat[category].push(pluginId);
      }
      continue;
    }

    // A requested category wins, then declaration order, where Featured is
    // first.
    const home =
      categories.find((category) =>
        preferCategories.includes(category as PluginCategoryKey),
      ) ?? categories[0];

    if (home == null) continue;

    pluginsByCat[home] = pluginsByCat[home] || [];
    pluginsByCat[home].push(pluginId);
  }

  return Object.fromEntries(
    Object.entries(pluginsByCat).filter(([, ids]) => ids.length > 0),
  );
}
