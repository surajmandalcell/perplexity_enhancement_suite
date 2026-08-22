import { NetworkInterceptMiddlewareManagerService } from "@/entrypoints/contexts/content-scripts/core-plugins/network-intercept/_service/service-init.loader";
import { parseWebSocketData } from "@/entrypoints/contexts/content-scripts/core-plugins/network-intercept/web-socket-message-parser";
import { AsyncLoaderRegistry } from "@/entrypoints/contexts/content-scripts/services/async-loaders";

declare module "@/entrypoints/contexts/content-scripts/services/async-loaders" {
  interface AsyncLoadersRegistry {
    "plugin:blockAnalyticEvents": void;
  }
}

export default function () {
  AsyncLoaderRegistry.register({
    id: "plugin:blockAnalyticEvents",
    dependencies: ["cache:pluginsEnableStates"],
    loader: ({ "cache:pluginsEnableStates": pluginsEnableStates }) => {
      if (!pluginsEnableStates["blockAnalyticEvents"]) return;

      NetworkInterceptMiddlewareManagerService.Root.addMiddleware({
        id: "block-analytic-events",
        priority: { position: "first" },
        middlewareFn({ data, stopPropagation, skip }) {
          switch (data.type) {
            case "networkIntercept:webSocketEvent": {
              const wsMessage = parseWebSocketData(data.payload.data);
              const payload = wsMessage.payload;

              const hasValidMessageStructure =
                wsMessage.messageId != null &&
                Array.isArray(payload) &&
                payload.length > 0 &&
                payload[0] != null;

              if (!hasValidMessageStructure) {
                return skip();
              }

              if (payload[0] === "analytics_event") {
                return stopPropagation("");
              }

              return skip();
            }
            case "networkIntercept:fetchEvent": {
              if (data.payload.url.includes("browser-intake-datadoghq")) {
                return stopPropagation("");
              }
              break;
            }
            case "networkIntercept:beaconEvent": {
              // `includes`, not `===`: one query string on the beacon URL used
              // to bypass this and the block failed open with no symptom.
              if (data.payload.url.includes("/rest/event/analytics")) {
                return stopPropagation("");
              }
              break;
            }
          }

          return skip();
        },
      });
    },
  });
}
