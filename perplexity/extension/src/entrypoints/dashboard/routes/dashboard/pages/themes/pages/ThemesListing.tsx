import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { useLocalThemes } from "@/entrypoints/core-plugins/custom-themes/indexed-db/useLocalThemes";
import { BUILTIN_THEME_REGISTRY } from "@/entrypoints/core-plugins/custom-themes/themes/built-in-themes";
import InstantCssEnable from "@/entrypoints/dashboard/routes/dashboard/pages/themes/components/InstantCssEnable";
import { ThemeSections } from "@/entrypoints/dashboard/routes/dashboard/pages/themes/components/ThemeSections";

import TablerPlus from "~icons/tabler/plus";

export function ThemesListing() {
  const navigate = useNavigate();

  const builtInThemes = BUILTIN_THEME_REGISTRY;

  const { data: localThemes } = useLocalThemes();

  return (
    <div className="x:flex x:flex-col x:gap-5">
      <header className="x:flex x:flex-col x:gap-4 x:sm:flex-row x:sm:items-center x:sm:justify-between">
        <div className="x:flex x:flex-col x:gap-1">
          <h2 className="x:text-[15px] x:font-semibold x:tracking-[-0.01em]">Themes</h2>
          <p className="x:text-[12px] x:text-[var(--dw-text-tertiary)]">
            Restyle Perplexity, or write your own CSS.
          </p>
        </div>
        <div className="x:flex x:shrink-0 x:items-center x:gap-2">
          <InstantCssEnable />

          <Button size="xs" onClick={() => navigate("new")}>
            <TablerPlus className="x:size-3.5" />
            New theme
          </Button>
        </div>
      </header>

      <ThemeSections
        localThemes={localThemes ?? []}
        builtInThemes={builtInThemes}
      />
    </div>
  );
}
