import {
  definePluginDashboardMeta,
  definePluginDependencies,
  definePluginMeta,
} from "@/entrypoints/services/plugins/defines";
import type { PluginManifestExports } from "@/entrypoints/services/plugins/types";
import {
  settingsSchemas,
  settingsStorage,
} from "@/plugins/force-model/settings";

declare module "@/entrypoints/services/plugins/types" {
  interface PluginsRegistry {
    [meta.id]: typeof manifest;
  }
}

const meta = definePluginMeta({
  id: "forceModel",
  name: "Force Model",
  description:
    "Pin every new search to one model, including searches from the address bar, where Perplexity falls back to Best.",
});

const dashboardMeta = definePluginDashboardMeta({
  tags: ["new", "pplxPro"],
  categories: ["featured", "queryBox"],
  uiRouteSegment: "force-model",
});

const dependencies = definePluginDependencies({
  plugins: ["networkIntercept"],
});

const manifest = {
  meta,
  dependencies,
  dashboardMeta,
  settingsSchemas,
  settingsStorage,
} satisfies PluginManifestExports;

export default manifest;
