import { Tabs, TabContent, TabsList, TabTrigger } from "@/components/ui/tabs";
import type { Theme } from "@/entrypoints/core-plugins/custom-themes/themes/theme.types";
import ThemeCard from "@/entrypoints/dashboard/routes/dashboard/pages/themes/components/ThemeCard/ThemeCard";
import { useViewport } from "@/hooks/useViewport";

type ThemeSectionsProps = {
  builtInThemes: Theme[];
  localThemes: Theme[];
};

export function ThemeSections({
  builtInThemes,
  localThemes,
}: ThemeSectionsProps) {
  const { isMobile } = useViewport();

  if (builtInThemes.length === 0 && localThemes.length === 0) {
    return (
      <div className="x:text-sm x:text-muted-foreground">No themes found.</div>
    );
  }

  return isMobile ? (
    <MobileThemeSections
      builtInThemes={builtInThemes}
      localThemes={localThemes}
    />
  ) : (
    <DesktopThemeSections
      builtInThemes={builtInThemes}
      localThemes={localThemes}
    />
  );
}

function ThemesGrid({
  themes,
  type,
}: {
  themes: Theme[];
  type: "local" | "built-in";
}) {
  return (
    <div className="x:grid x:grid-cols-[repeat(auto-fill,minmax(min(100%,16rem),1fr))] x:gap-4">
      {themes.map((theme) => (
        <ThemeCard key={theme.id} theme={theme} type={type} />
      ))}
    </div>
  );
}

function MobileThemeSections({
  builtInThemes,
  localThemes,
}: ThemeSectionsProps) {
  const defaultTab = localThemes.length > 0 ? "local" : "built-in";

  return (
    <Tabs defaultValue={defaultTab}>
      <TabsList className="x:mx-auto x:w-full x:max-w-fit x:flex-nowrap x:overflow-x-auto x:border x:bg-secondary x:*:whitespace-nowrap">
        {localThemes.length > 0 && (
          <TabTrigger value="local">Local Themes</TabTrigger>
        )}
        {builtInThemes.length > 0 && (
          <TabTrigger value="built-in">Built in</TabTrigger>
        )}
        <TabTrigger value="community">Community</TabTrigger>
      </TabsList>

      {builtInThemes.length > 0 && (
        <TabContent value="built-in" className="x:mt-4">
          <ThemesGrid themes={builtInThemes} type="built-in" />
        </TabContent>
      )}

      {localThemes.length > 0 && (
        <TabContent value="local" className="x:mt-4">
          <ThemesGrid themes={localThemes} type="local" />
        </TabContent>
      )}

      <TabContent value="community" className="x:mt-4">
        <div className="x:text-center x:text-muted-foreground x:md:text-left">
          Nothing here yet.
        </div>
      </TabContent>
    </Tabs>
  );
}

function DesktopThemeSections({
  builtInThemes,
  localThemes,
}: ThemeSectionsProps) {
  return (
    <div className="x:flex x:flex-col x:gap-8">
      {localThemes.length > 0 && (
        <section>
          <h2 className="x:mb-4 x:text-lg x:font-semibold">Local Themes</h2>
          <ThemesGrid themes={localThemes} type="local" />
        </section>
      )}

      {builtInThemes.length > 0 && (
        <section>
          <h2 className="x:mb-3 x:text-sm x:font-semibold x:tracking-wide x:text-muted-foreground x:uppercase">
            Built in
          </h2>
          <ThemesGrid themes={builtInThemes} type="built-in" />
        </section>
      )}

      <section>
        <h2 className="x:mb-3 x:text-sm x:font-semibold x:tracking-wide x:text-muted-foreground x:uppercase">
          Community
        </h2>
        <div className="x:text-sm x:text-muted-foreground">
          Nothing here yet.
        </div>
      </section>
    </div>
  );
}
