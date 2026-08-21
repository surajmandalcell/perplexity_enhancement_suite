import { NetworkInterceptMiddlewareManagerService } from "@/entrypoints/contexts/content-scripts/core-plugins/network-intercept/_service/service-init.loader";

const webSocketOriginalSend = WebSocket.prototype.send;

export function initWebSocketInterceptor() {
  WebSocket.prototype.send = async function (data) {
    if (typeof data === "string") {
      const resp =
        await NetworkInterceptMiddlewareManagerService.Proxy.executeMiddlewares(
          {
            data: {
              type: "networkIntercept:webSocketEvent",
              event: "send",
              payload: { url: this.url, data },
            },
          },
        );

      if (resp != null && typeof resp === "object" && "data" in resp) {
        if (resp.data === "") {
          return;
        }

        data = resp.payload.data;
      }
    }

    return webSocketOriginalSend.apply(this, [data]);
  };
}
