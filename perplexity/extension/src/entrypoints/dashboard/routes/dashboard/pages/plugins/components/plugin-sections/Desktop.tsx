import { H2 } from "@/components/ui/typography";
import NoPluginsFound from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/NoPluginsFound";
import { PluginsGrid } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/PluginsGrid";
import { useFilteredPluginCategories } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/hooks/useFilteredPluginCategories";
import { useFilteredPlugins } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/hooks/useFilteredPlugins";
import { usePluginFilters } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/hooks/usePluginFilters";
import PluginDashboardMetaConsts from "@/entrypoints/services/plugins/dashboard-meta";
import { type PluginCategoryKey } from "@/entrypoints/services/plugins/dashboard-meta/types";

export default function DesktopPluginSections() {
  const { filters } = usePluginFilters();

  const filteredPluginIds = useFilteredPlugins({
    searchTerm: filters.searchTerm,
    selectedTags: filters.tags,
    excludeTags: filters.excludeTags,
    categories: filters.categories,
  });

  const filteredPluginsByCat = useFilteredPluginCategories({
    filteredPluginIds,
  });

  if (filteredPluginIds.length === 0) {
    return <NoPluginsFound />;
  }

  return (
    <div className="x:flex x:flex-col x:gap-5">
      {Object.entries(filteredPluginsByCat).map(([category, pluginIds]) => {
        const categoryMeta =
          PluginDashboardMetaConsts.categories[category as PluginCategoryKey];

        if (categoryMeta == null) {
          return null;
        }

        return (
          <section key={category} className="x:flex x:flex-col x:gap-2">
            <div className="x:flex x:flex-col x:gap-0.5">
              <H2 className="x:text-[11px]! x:font-semibold x:tracking-wide x:text-muted-foreground x:uppercase">
                {categoryMeta.label || category}
              </H2>
              {!!categoryMeta.description && (
                <div className="x:text-[12px] x:text-muted-foreground/80">
                  {categoryMeta.description}
                </div>
              )}
            </div>
            <PluginsGrid pluginIds={pluginIds} />
          </section>
        );
      })}
    </div>
  );
}
