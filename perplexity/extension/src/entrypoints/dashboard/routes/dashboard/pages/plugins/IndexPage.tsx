import { Outlet } from "react-router-dom";

import { Button } from "@/components/ui/button";
import CategoryChips from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/CategoryChips";
import PluginSections from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-sections/PluginSections";
import PluginsFilter from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugins-filter";
import SearchInput from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/SearchInput";
import { useFilteredPluginCategories } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/hooks/useFilteredPluginCategories";
import { useFilteredPlugins } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/hooks/useFilteredPlugins";
import PluginsEnableSet from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/PluginsEnableSet";

import TablerRefresh from "~icons/tabler/refresh";

export default function IndexPage() {
  // Counts describe what exists, not what survived the current filter, so the
  // chips never shift under you while you use them.
  const allPluginIds = useFilteredPlugins({
    searchTerm: "",
    selectedTags: [],
    excludeTags: [],
    categories: [],
  });
  const countsByCategory = useFilteredPluginCategories({
    filteredPluginIds: allPluginIds,
  });

  const counts = Object.fromEntries(
    Object.entries(countsByCategory).map(([key, ids]) => [key, ids.length]),
  );

  return (
    <div className="x:flex x:size-full x:flex-col x:gap-3.5">
      <header className="x:flex x:items-start x:justify-between x:gap-3">
        <div className="x:flex x:min-w-0 x:flex-col x:gap-0.5">
          <h2 className="x:text-[15px] x:font-semibold x:tracking-[-0.01em]">
            Plugins
          </h2>
          <p className="x:text-[12px] x:text-[var(--dw-text-tertiary)]">
            Changes apply after a page reload.
          </p>
        </div>
        <div className="x:flex x:shrink-0 x:items-center x:gap-1.5">
          {/* The panel sits on top of the page it changes, so the reload the
              note asks for is one click away rather than a trip to the tab.
              It is a utility though, not a choice, so it stays quiet next to
              Presets, which opens something. */}
          <Button
            variant="ghost"
            size="xs"
            aria-label="Reload the page"
            onClick={() => window.location.reload()}
          >
            <TablerRefresh className="x:size-3.5" />
            Reload
          </Button>
          <PluginsEnableSet />
        </div>
      </header>

      <div className="x:flex x:w-full x:gap-2">
        <SearchInput />
        <PluginsFilter />
      </div>

      <CategoryChips counts={counts} />

      <PluginSections />

      <Outlet />
    </div>
  );
}
