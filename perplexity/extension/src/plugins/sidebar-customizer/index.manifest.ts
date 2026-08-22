import {
  definePluginDashboardMeta,
  definePluginDependencies,
  definePluginMeta,
} from "@/entrypoints/services/plugins/defines";
import type { PluginManifestExports } from "@/entrypoints/services/plugins/types";
import {
  settingsSchemas,
  settingsStorage,
} from "@/plugins/sidebar-customizer/settings";

declare module "@/entrypoints/services/plugins/types" {
  interface PluginsRegistry {
    [meta.id]: typeof manifest;
  }
}

const meta = definePluginMeta({
  id: "sidebarCustomizer",
  name: "Sidebar Customizer",
  description:
    "Choose which sidebar entries appear, reorder them, and pin threads to a Favourites section.",
});

const dashboardMeta = definePluginDashboardMeta({
  tags: ["new", "ui", "desktopOnly"],
  categories: ["featured", "sidebar"],
  uiRouteSegment: "sidebar-customizer",
});

const dependencies = definePluginDependencies({
  plugins: ["spaRouter"],
});

const manifest = {
  meta,
  dependencies,
  dashboardMeta,
  settingsSchemas,
  settingsStorage,
} satisfies PluginManifestExports;

export default manifest;
