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

  const allPluginsByCat = useFilteredPluginCategories({
    filteredPluginIds,
    dedupe: true,
    preferCategories: filters.categories,
  });

  // A plugin can sit in several categories, so filtering to one still leaves
  // it grouped under the others and it rendered once per bucket. Narrow the
  // buckets to what was actually asked for.
  const filteredPluginsByCat =
    filters.categories.length > 0
      ? Object.fromEntries(
          Object.entries(allPluginsByCat).filter(([category]) =>
            filters.categories.includes(category as PluginCategoryKey),
          ),
        )
      : allPluginsByCat;

  if (filteredPluginIds.length === 0) {
    return <NoPluginsFound />;
  }

  // With one category picked in the sidebar, the section heading would just
  // repeat what the nav already says.
  const hideSectionHeadings = filters.categories.length === 1;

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
            {!hideSectionHeadings && (
              <div className="x:flex x:flex-col x:gap-0.5">
                <H2 className="x:text-[10px]! x:font-semibold x:tracking-[0.06em] x:text-[var(--dw-text-tertiary)] x:uppercase">
                  {categoryMeta.label || category}
                </H2>
                {!!categoryMeta.description && (
                  <div className="x:text-[12px] x:text-[var(--dw-text-tertiary)]">
                    {categoryMeta.description}
                  </div>
                )}
              </div>
            )}
            <PluginsGrid pluginIds={pluginIds} />
          </section>
        );
      })}
    </div>
  );
}
