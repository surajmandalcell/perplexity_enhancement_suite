import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import ExtensionIconActionSelect from "@/entrypoints/dashboard/routes/dashboard/pages/settings/components/ExtensionIconActionSelect";
import ManagePermissionsDialogWrapper from "@/entrypoints/dashboard/routes/dashboard/pages/settings/components/ManagePermissionsDialogWrapper";
import UiScaleSelect from "@/entrypoints/dashboard/routes/dashboard/pages/settings/components/UiScaleSelect";
import SettingsItem from "@/entrypoints/dashboard/routes/dashboard/pages/settings/SettingsItem";
import SettingsSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/SettingsSection";

export default function GeneralSection() {
  const navigate = useNavigate();

  return (
    <SettingsSection title="General">
      <SettingsItem
        title="Permissions"
        description="Chrome asks for these in its own window"
      >
        <ManagePermissionsDialogWrapper>
          <Button>Manage</Button>
        </ManagePermissionsDialogWrapper>
      </SettingsItem>
      <SettingsItem
        title="Interface scale"
        description="The panel renders at its own size, ignoring the page's zoom"
      >
        <UiScaleSelect />
      </SettingsItem>
      <SettingsItem
        title="Toolbar icon"
        description="What clicking the extension icon does"
      >
        <ExtensionIconActionSelect />
      </SettingsItem>
      <SettingsItem
        title="Onboarding"
        description="Walk through the setup again"
      >
        <Button variant="outline" onClick={() => navigate("/onboarding")}>
          Restart
        </Button>
      </SettingsItem>
    </SettingsSection>
  );
}
