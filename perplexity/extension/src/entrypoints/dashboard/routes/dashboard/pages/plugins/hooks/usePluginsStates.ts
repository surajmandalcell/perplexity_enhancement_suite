import { APP_CONFIG } from "@/app.config";
import { PluginsStatesV2Service } from "@/entrypoints/services/externals/cplx-api/plugins-states";
import {
  initializePluginStates,
  updatePluginStatesWithFeatureCompat,
} from "@/entrypoints/services/externals/cplx-api/plugins-states/utils";

export default function usePluginsStates() {
  const pluginsStates = updatePluginStatesWithFeatureCompat({
    pluginsStates: initializePluginStates(),
    featureCompat: PluginsStatesV2Service.featureCompatInlineQueryFn(),
    currentVersion: APP_CONFIG.VERSION,
    latestAvailableVersion: APP_CONFIG.VERSION,
  });

  return {
    pluginsStates,
    isLoading: false,
  };
}
