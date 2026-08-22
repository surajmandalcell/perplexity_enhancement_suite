import { create } from "mutative";

import { NetworkInterceptMiddlewareManagerService } from "@/entrypoints/contexts/content-scripts/core-plugins/network-intercept/_service/service-init.loader";
import {
  encodePerplexityAskEvent,
  parsePerplexityAskEvent,
} from "@/entrypoints/contexts/content-scripts/core-plugins/network-intercept/utils/parse-perplexity-ask-event";
import { AsyncLoaderRegistry } from "@/entrypoints/contexts/content-scripts/services/async-loaders";
import { PluginsSettingSnapshotsService } from "@/entrypoints/services/plugins/settings/snapshots";

declare module "@/entrypoints/contexts/content-scripts/services/async-loaders" {
  interface AsyncLoadersRegistry {
    "plugin:forceModel:networkInterceptMiddlewares": void;
  }
}

/**
 * Sets one field on the outgoing ask, and nothing else.
 *
 * Measured on a live account: `pplx.search-models-v4` held
 * {"search":"claude45sonnet"} while a search submitted from the address bar
 * came back with display_model "pplx_pro". Perplexity persists the choice and
 * then does not apply it on that path, which is the "it keeps reverting to
 * Best" everyone runs into.
 *
 * The request is the only place that decides, so this rewrites the request.
 * Deliberately nothing on the response side: the old model selector round
 * tripped every streamed event across the world boundary, which is what made
 * a search feel slow. One JSON parse and re-encode per submitted query costs
 * nothing measurable.
 */
type ForceDecision =
  | { apply: false; reason: "disabled" | "no-model" | "retry" }
  | { apply: true; model: string };

/**
 * Pulled out of the middleware so it can be tested without a page, a socket or
 * the loader graph. Everything the middleware decides is here.
 */
export function decideForcedModel({
  settings,
  querySource,
}: {
  settings: { enabled: boolean; model: string; includeRetries: boolean };
  querySource: string | undefined;
}): ForceDecision {
  if (!settings.enabled) return { apply: false, reason: "disabled" };
  if (!settings.model) return { apply: false, reason: "no-model" };

  if (!settings.includeRetries && querySource === "retry") {
    return { apply: false, reason: "retry" };
  }

  return { apply: true, model: settings.model };
}

export default function () {
  AsyncLoaderRegistry.register({
    id: "plugin:forceModel:networkInterceptMiddlewares",
    dependencies: ["cache:pluginsEnableStates"],
    loader: ({ "cache:pluginsEnableStates": pluginsEnableStates }) => {
      if (!pluginsEnableStates["forceModel"]) return;

      NetworkInterceptMiddlewareManagerService.Root.updateMiddleware({
        id: "force-model",
        middlewareFn({ data, skip }) {
          const isWebSocketSend =
            data.type === "networkIntercept:webSocketEvent" &&
            data.event === "send";
          const isHttpSend =
            data.type === "networkIntercept:fetchEvent" &&
            data.event === "request";

          if (!isWebSocketSend && !isHttpSend) return skip();

          const settings =
            PluginsSettingSnapshotsService.getPluginSnapshot("forceModel");

          if (!settings.enabled || !settings.model) return skip();

          const parsed = parsePerplexityAskEvent({
            rawData: data.payload.data,
            url: data.payload.url,
          });

          if (parsed == null) return skip();

          const decision = decideForcedModel({
            settings,
            querySource: parsed.params.query_source,
          });

          if (!decision.apply) return skip();

          const params = create(parsed.params, (draft) => {
            draft.model_preference = decision.model;
          });

          return encodePerplexityAskEvent({
            newPayload: { ...parsed, params },
            url: data.payload.url,
          });
        },
      });
    },
  });
}
