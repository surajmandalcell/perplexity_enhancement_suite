import AboutSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/sections/AboutSection";
import DataMigrationSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/sections/DataMigrationSection";
import DevToolsSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/sections/DevToolsSection";
import GeneralSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/sections/GeneralSection";
import TroubleshootingSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/sections/TroubleshootingSection";

export function IndexPage() {
  return (
    <div className="x:flex x:flex-col x:gap-5">
      <GeneralSection />
      <DataMigrationSection />
      <TroubleshootingSection />
      <DevToolsSection />
      <AboutSection />
    </div>
  );
}
