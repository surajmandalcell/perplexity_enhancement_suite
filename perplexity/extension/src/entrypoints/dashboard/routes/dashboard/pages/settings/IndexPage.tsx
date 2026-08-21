import DataMigrationSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/sections/DataMigrationSection";
import DevToolsSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/sections/DevToolsSection";
import GeneralSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/sections/GeneralSection";
import TroubleshootingSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/sections/TroubleshootingSection";

export function IndexPage() {
  return (
    <div className="x:flex x:flex-col x:gap-5">
      <header className="x:flex x:flex-col x:gap-0.5">
        <h2 className="x:text-[15px] x:font-semibold x:tracking-[-0.01em]">
          Settings
        </h2>
        <p className="x:text-[12px] x:text-[var(--dw-text-tertiary)]">
          Permissions, your data, and getting out of trouble.
        </p>
      </header>

      <GeneralSection />
      <DataMigrationSection />
      <TroubleshootingSection />
      <DevToolsSection />
    </div>
  );
}
