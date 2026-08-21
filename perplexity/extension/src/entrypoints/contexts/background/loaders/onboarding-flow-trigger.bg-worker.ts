import { APP_CONFIG } from "@/app.config";

export default function () {
  chrome.runtime.onInstalled.addListener(({ reason }) => {
    if (APP_CONFIG.IS_DEV) {
      return;
    }

    if (reason === chrome.runtime.OnInstalledReason.INSTALL) {
      // Onboarding lives in the in-page overlay, so send the user to
      // Perplexity; the content script opens it on the onboarding route.
      void chrome.tabs.create({
        url: "https://www.perplexity.ai/?cplx-onboarding=1",
      });
    }
  });
}
