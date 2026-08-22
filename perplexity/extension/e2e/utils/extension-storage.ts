import type { BrowserContext } from "@playwright/test";

/**
 * Keys the suite has to clear between runs.
 *
 * The profile is shared and persistent so a Cloudflare clearance survives, and
 * anything the extension writes to `chrome.storage.local` survives with it.
 * The panel now reopens on the route you left, which means a screenshot run
 * that ended on Settings would hand the next smoke run a panel that never
 * shows a plugin card.
 */
const KEYS = ["misc:lastRoute"];

export async function resetExtensionStorage(context: BrowserContext) {
  const worker =
    context.serviceWorkers()[0] ??
    (await context.waitForEvent("serviceworker", { timeout: 10_000 }));

  await worker.evaluate(
    async (keys) => chrome.storage.local.remove(keys),
    KEYS,
  );
}
