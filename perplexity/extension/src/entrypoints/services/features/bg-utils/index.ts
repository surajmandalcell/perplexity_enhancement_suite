export const backgroundProxyServiceName = "BgUtilsService";

export class BgUtilsServiceImpl {
  static async openExtensionsManagementPage() {
    void chrome.tabs.create({
      url: `chrome://extensions?id=${chrome.runtime.id}`,
    });
  }

  static async setTabZoom({ tabId, zoom }: { tabId: number; zoom: number }) {
    chrome.tabs.setZoomSettings(
      tabId,
      {
        mode: "automatic",
        scope: "per-tab",
        defaultZoomFactor: zoom,
      },
      function () {
        if (chrome.runtime.lastError) {
          console.error(
            "Failed to set tab zoom settings:",
            JSON.stringify(chrome.runtime.lastError),
          );
          return;
        }

        chrome.tabs.setZoom(tabId, zoom, () => {
          if (chrome.runtime.lastError) {
            console.error(
              "Failed to set tab zoom:",
              JSON.stringify(chrome.runtime.lastError),
            );
          }
        });
      },
    );
  }
}

export type BgUtilsService = typeof BgUtilsServiceImpl;
