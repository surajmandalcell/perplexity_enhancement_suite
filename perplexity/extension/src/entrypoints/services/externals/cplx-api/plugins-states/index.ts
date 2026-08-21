import { APP_CONFIG } from "@/app.config";
import { featureCompatResourceConfig } from "@/entrypoints/services/externals/cplx-api/plugins-states/index.remote-resources";
import type { FeatureCompatibility } from "@/entrypoints/services/externals/cplx-api/plugins-states/types";
import type { PluginsEnableStates } from "@/entrypoints/services/externals/cplx-api/plugins-states/types";
import {
  getEnableStates,
  initializePluginStates,
  updatePluginStatesWithFeatureCompat,
  type LocalEnableStates as LocalPluginsEnableStates,
} from "@/entrypoints/services/externals/cplx-api/plugins-states/utils";
import { getRemoteResource } from "@/entrypoints/services/externals/cplx-api/remote-resources/utils";
import { isInContentScript } from "@/utils/misc/utils";

export class PluginsStatesV2Service {
  static featureCompatInlineQueryFn(): FeatureCompatibility {
    return getRemoteResource(featureCompatResourceConfig);
  }

  static cachedEnableStates: PluginsEnableStates | null = null;

  static localEnableStates: LocalPluginsEnableStates | null = null;

  static featureCompat: FeatureCompatibility | null = null;

  static getEnableStatesCachedSync(): PluginsEnableStates {
    invariant(
      isInContentScript(),
      "This method can ONLY be used in content script",
    );

    if (this.cachedEnableStates) return this.cachedEnableStates;

    invariant(
      PluginsStatesV2Service.localEnableStates != null,
      "[PluginsStatesService] Local enable states not found or hasnt been initialized yet",
    );

    invariant(
      PluginsStatesV2Service.featureCompat != null,
      "[PluginsStatesService] Feature compat not found or hasnt been initialized yet",
    );

    const pluginsStates = initializePluginStates();

    const withFeatureCompat = updatePluginStatesWithFeatureCompat({
      pluginsStates,
      featureCompat: PluginsStatesV2Service.featureCompat,
      currentVersion: APP_CONFIG.VERSION,
      latestAvailableVersion: APP_CONFIG.VERSION,
    });

    const enableStates = getEnableStates({
      pluginsStates: withFeatureCompat,
      localEnableStates: PluginsStatesV2Service.localEnableStates,
    });

    this.cachedEnableStates = enableStates;

    return enableStates;
  }
}
