import ClearAllDataButton from "@/entrypoints/dashboard/routes/dashboard/pages/settings/components/ClearAllDataButton";
import ClearRemoteResourcesCache from "@/entrypoints/dashboard/routes/dashboard/pages/settings/components/ClearRemoteResourcesCache";
import SupportChannels from "@/entrypoints/dashboard/routes/dashboard/pages/settings/components/SupportChannels";
import SettingsItem from "@/entrypoints/dashboard/routes/dashboard/pages/settings/SettingsItem";
import SettingsSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/SettingsSection";

export default function TroubleshootingSection() {
  return (
    <SettingsSection title="Troubleshooting">
      <SettingsItem
        title="Clear cache"
        description="Drop stored API responses and fetch them again"
      >
        <ClearRemoteResourcesCache />
      </SettingsItem>
      <SettingsItem
        title="Reset everything"
        description="Wipes plugins, themes and settings. There is no undo."
      >
        <ClearAllDataButton />
      </SettingsItem>
      <SettingsItem
        title="Something broken?"
        description="Report it on GitHub and it gets looked at"
      >
        <SupportChannels />
      </SettingsItem>
    </SettingsSection>
  );
}
