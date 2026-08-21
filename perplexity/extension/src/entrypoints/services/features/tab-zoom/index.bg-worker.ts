import { onMessage } from "@/types/chrome-runtime-message";

/**
 * `chrome.tabs.getZoom` is not exposed to content scripts, and the panel needs
 * it to divide the host page's zoom back out of its own layout. Host access to
 * the tab is enough; this needs no extra permission.
 */
export default function () {
  onMessage({
    getTabZoom: async (_message, sender) => {
      const tabId = sender.tab?.id;

      if (tabId == null) return 1;

      const [zoom] = await tryCatch(() => chrome.tabs.getZoom(tabId));

      return typeof zoom === "number" && zoom > 0 ? zoom : 1;
    },
  });
}
