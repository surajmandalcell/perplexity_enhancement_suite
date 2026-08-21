import { APP_CONFIG } from "@/app.config";
import { sendMessageToTab } from "@/types/chrome-runtime-message";

/**
 * Settings live in an overlay inside the Perplexity page, so "open settings"
 * means: find a Perplexity tab, focus it, and tell its content script to open.
 * With no such tab, open one -- the overlay is reachable from the page itself.
 */
export async function openSettingsOverlay({
  route,
}: { route?: string } = {}): Promise<void> {
  const [activeTab] = await chrome.tabs.query({
    active: true,
    currentWindow: true,
    url: APP_CONFIG["perplexity-ai"].globalMatches,
  });

  const target = activeTab ?? (await findAnyPerplexityTab());

  if (target?.id == null) {
    await chrome.tabs.create({ url: "https://www.perplexity.ai/" });
    return;
  }

  await chrome.tabs.update(target.id, { active: true });
  await chrome.windows.update(target.windowId, { focused: true });

  // Right after a navigation the content script may not be listening yet.
  const [, error] = await tryCatch(() =>
    sendMessageToTab(target.id!, "toggleSettingsOverlay", { route }),
  );

  if (error) {
    console.warn("[OpenSettings] Content script not reachable:", error);
  }
}

async function findAnyPerplexityTab() {
  const [tab] = await chrome.tabs.query({
    url: APP_CONFIG["perplexity-ai"].globalMatches,
  });

  return tab;
}
