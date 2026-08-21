import DesktopPluginSections from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-sections/Desktop";
import MobilePluginSections from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-sections/Mobile";
import { useViewport } from "@/hooks/useViewport";

export default function PluginSections() {
  const { isMobile } = useViewport();

  return isMobile ? <MobilePluginSections /> : <DesktopPluginSections />;
}
