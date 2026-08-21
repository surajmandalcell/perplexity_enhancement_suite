import Credits from "@/components/Credits";
import SettingsSection from "@/entrypoints/dashboard/routes/dashboard/pages/settings/SettingsSection";

export default function AboutSection() {
  return (
    <SettingsSection title="About">
      <div className="x:py-4">
        <Credits />
      </div>
    </SettingsSection>
  );
}
