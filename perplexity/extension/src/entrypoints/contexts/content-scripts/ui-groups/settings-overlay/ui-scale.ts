import { sendMessage } from "@/types/chrome-runtime-message";

declare module "@/types/chrome-runtime-message" {
  interface EventHandlers {
    /** Chrome's page zoom for the calling tab. Content scripts cannot read it. */
    getTabZoom: () => Promise<number>;
  }
}

/** Tailwind utilities in this codebase are authored against a 16px root. */
const DESIGN_ROOT_PX = 16;

const SCALE_VAR = "--cplx-ui-zoom";
const USER_SCALE_VAR = "--cplx-ui-scale";

/**
 * The panel renders at its own 100%, whatever the host is doing.
 *
 * Two host effects reach inside it. Tailwind sizes in `rem` resolve against
 * the host document's root font size, so a host that ships anything other
 * than 16px silently rescales every padding and icon in the panel. Chrome's
 * page zoom then scales the result again. Both are divided back out here, so
 * "100%" in the panel means 100% of the design, not of Perplexity.
 *
 * The user's own scale multiplies on top, which is the only scaling that
 * should survive.
 */
export function applyUiScale(root: HTMLElement, userScale: number): void {
  const hostRootPx =
    parseFloat(getComputedStyle(document.documentElement).fontSize) ||
    DESIGN_ROOT_PX;

  const remCorrection = DESIGN_ROOT_PX / hostRootPx;

  root.style.setProperty(USER_SCALE_VAR, String(userScale));
  root.style.setProperty(
    SCALE_VAR,
    String(round(userScale * remCorrection * (1 / currentPageZoom))),
  );
}

let currentPageZoom = 1;

/**
 * Chrome's page zoom is only readable from a privileged context, so the
 * background worker reads it and this asks. A failure leaves the zoom at 1,
 * which is the same panel the user had before any of this existed.
 */
export async function refreshPageZoom(): Promise<number> {
  const [zoom] = await tryCatch(() => sendMessage("getTabZoom"));

  currentPageZoom = typeof zoom === "number" && zoom > 0 ? zoom : 1;

  return currentPageZoom;
}

/** Chrome fires no zoom event at the page, so poll while the panel is open. */
export function watchPageZoom(onChange: () => void): () => void {
  let stopped = false;

  const tick = async () => {
    const previous = currentPageZoom;
    await refreshPageZoom();
    if (!stopped && currentPageZoom !== previous) onChange();
  };

  const interval = setInterval(() => void tick(), 1000);

  return () => {
    stopped = true;
    clearInterval(interval);
  };
}

function round(value: number) {
  return Math.round(value * 10000) / 10000;
}
