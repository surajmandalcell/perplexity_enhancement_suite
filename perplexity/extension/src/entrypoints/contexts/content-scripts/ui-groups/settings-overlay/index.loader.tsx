import { lazily } from "react-lazily";

import { csUiMount } from "@/entrypoints/contexts/content-scripts/ui-groups/_root/CsUiRoot";
import { settingsOverlayStore } from "@/entrypoints/contexts/content-scripts/ui-groups/settings-overlay/store";
import { onMessage } from "@/types/chrome-runtime-message";

declare module "@/types/chrome-runtime-message" {
  interface EventHandlers {
    toggleSettingsOverlay: (params: { route?: string }) => void;
  }
}

const { default: SettingsOverlay } = lazily(
  () =>
    import("@/entrypoints/contexts/content-scripts/ui-groups/settings-overlay/SettingsOverlay"),
);

/** Set by the background worker on a fresh install. @see onboarding-flow-trigger */
const ONBOARDING_PARAM = "cplx-onboarding";

export default function () {
  csUiMount({
    id: "uiGroup:settingsOverlay",
    component: <SettingsOverlay />,
  });

  onMessage({
    toggleSettingsOverlay: (message) => {
      settingsOverlayStore.getState().toggle(message.data.route);
    },
  });

  if (new URLSearchParams(window.location.search).has(ONBOARDING_PARAM)) {
    // Drop the marker before opening, so a reload does not reopen onboarding.
    const url = new URL(window.location.href);
    url.searchParams.delete(ONBOARDING_PARAM);
    window.history.replaceState(null, "", url.toString());

    settingsOverlayStore.getState().open("/onboarding");
  }

  // The extension's own affordance, on a chord Perplexity does not claim.
  window.addEventListener(
    "keydown",
    (event) => {
      if (!event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.code !== "Comma") return;

      event.preventDefault();
      settingsOverlayStore.getState().toggle();
    },
    true,
  );
}
