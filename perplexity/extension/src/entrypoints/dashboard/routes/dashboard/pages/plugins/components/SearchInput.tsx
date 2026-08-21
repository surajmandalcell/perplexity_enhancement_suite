import { useHotkey } from "@tanstack/react-hotkeys";

import { Input } from "@/components/ui/input";
import { usePluginFilters } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/hooks/usePluginFilters";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";
import { getPlatform } from "@/hooks/usePlatformDetection";
import { useViewport } from "@/hooks/useViewport";
import { keysToString } from "@/utils/misc/utils";
import { parseHotkeyCombo } from "@/utils/wrappers/hotkeys-js";

const SEARCH_COMBO = keysToString([
  getPlatform() === "mac" ? Key.Meta : Key.Control,
  "e",
]);

const SEARCH_HOTKEY = parseHotkeyCombo(SEARCH_COMBO);

export default function SearchInput() {
  const { isMobile } = useViewport();
  const { filters, setFilters } = usePluginFilters();

  // The field stays uncontrolled so typing never waits on the filter pass over
  // every plugin; only the filter itself is debounced.
  const applySearch = useDebouncedCallback((searchTerm: string) => {
    setFilters({ ...filters, searchTerm });
  }, 200);

  useHotkey(
    SEARCH_HOTKEY,
    (e) => {
      e.preventDefault();
      $("#search-plugins").trigger("focus");
    },
    {
      preventDefault: false,
      stopPropagation: false,
      ignoreInputs: false,
    },
  );

  return (
    <Input
      id="search-plugins"
      type="search"
      placeholder={
        isMobile ? "Search plugins" : `Search plugins (${SEARCH_COMBO})`
      }
      defaultValue={filters.searchTerm}
      onChange={(e) => applySearch(e.target.value)}
    />
  );
}
