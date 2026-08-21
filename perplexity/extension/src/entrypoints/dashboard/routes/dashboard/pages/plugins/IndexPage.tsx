import { Outlet } from "react-router-dom";

import { Button } from "@/components/ui/button";
import PluginSections from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-sections/PluginSections";
import PluginsFilter from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugins-filter";
import SearchInput from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/SearchInput";
import PluginsEnableSet from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/PluginsEnableSet";

import TablerRefresh from "~icons/tabler/refresh";

export default function IndexPage() {
  return (
    <div className="x:flex x:size-full x:flex-col x:gap-4">
      <header className="x:flex x:items-start x:justify-between x:gap-3">
        <div className="x:flex x:min-w-0 x:flex-col x:gap-0.5">
          <h2 className="x:text-[15px] x:font-semibold x:tracking-tight">
            Plugins
          </h2>
          <p className="x:text-[12px] x:text-muted-foreground">
            Changes apply after a page reload.
          </p>
        </div>
        <div className="x:flex x:shrink-0 x:items-center x:gap-1.5">
          <PluginsEnableSet />
          {/* The panel sits on top of the page it changes, so the reload the
              note asks for is one click away rather than a trip to the tab. */}
          <Button
            variant="outline"
            size="xs"
            onClick={() => window.location.reload()}
          >
            <TablerRefresh className="x:mr-1 x:size-3.5" />
            Reload
          </Button>
        </div>
      </header>

      <div className="x:flex x:w-full x:gap-2">
        <SearchInput />
        <PluginsFilter />
      </div>

      <PluginSections />

      <Outlet />
    </div>
  );
}
