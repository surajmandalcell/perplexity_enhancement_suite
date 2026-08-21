import FilterBase from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugins-filter/FilterBase";
import { usePluginFilterSelection } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/hooks/useFilterSelection";
import { usePluginFilters } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/hooks/usePluginFilters";
import PluginDashboardMetaConsts from "@/entrypoints/services/plugins/dashboard-meta";

export default function TagsFilter() {
  const { filters } = usePluginFilters();
  const { handleTagSelect } = usePluginFilterSelection();

  return (
    <FilterBase
      title="Tags"
      items={PluginDashboardMetaConsts.tags}
      selectedItems={filters.tags}
      excludedItems={filters.excludeTags}
      onSelect={handleTagSelect}
    />
  );
}
