import ExportDataButtons from "@/entrypoints/dashboard/routes/dashboard/pages/settings/components/ExportDataButtons";
import ImportDataButtons from "@/entrypoints/dashboard/routes/dashboard/pages/settings/components/ImportDataButtons";
import SettingsItem from "@/entrypoints/dashboard/routes/dashboard/pages/settings/SettingsItem";
import SettingsSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/SettingsSection";

export default function DataMigrationSection() {
  return (
    <SettingsSection title="Data">
      <SettingsItem
        title="Import"
        description="Restore plugins, themes and settings from a backup"
      >
        <ImportDataButtons />
      </SettingsItem>
      <SettingsItem
        title="Export"
        description="Save every plugin, theme and setting to a file"
      >
        <ExportDataButtons />
      </SettingsItem>
    </SettingsSection>
  );
}
