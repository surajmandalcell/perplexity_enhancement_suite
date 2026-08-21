import fs from "node:fs";
import path from "node:path";

import type { BrowserContext } from "@playwright/test";
import { chromium } from "@playwright/test";

import { E2E_CONFIG } from "~/e2e/config";

type SetupBrowserOptions = {
  headless?: boolean;
  /** Optional Pro session cookies. Most checks do not need to be signed in. */
  cookies?: Parameters<BrowserContext["addCookies"]>[0];
  /**
   * Persistent profile name under e2e/chrome-instances. Sharing one keeps a
   * Cloudflare clearance from `pnpm warmup` available to later runs.
   */
  profile?: string;
};

/**
 * Launches a browser with the built extension loaded.
 *
 * Uses Playwright's bundled Chrome for Testing on purpose. Chrome 137 dropped
 * `--load-extension` from stable, so pointing CHROME_PATH at a normal Chrome
 * install gives you a browser with no extension and no error. Loading the same
 * folder by hand through chrome://extensions still works, which is what the
 * dev loop does.
 */
export async function setupBrowser({
  headless = E2E_CONFIG.HEADLESS,
  cookies = [],
  profile = "default",
}: SetupBrowserOptions = {}): Promise<BrowserContext> {
  assertExtensionBuilt();

  const userDataDir = path.join(E2E_CONFIG.TEMP_CHROME_INSTANCES_DIR, profile);

  const context = await chromium.launchPersistentContext(userDataDir, {
    headless,
    executablePath: E2E_CONFIG.CHROME_PATH,
    viewport: E2E_CONFIG.VIEWPORT,
    args: [
      `--disable-extensions-except=${E2E_CONFIG.EXTENSION_PATH}`,
      `--load-extension=${E2E_CONFIG.EXTENSION_PATH}`,
    ],
  });

  if (cookies.length > 0) {
    await context.addCookies(cookies);
  }

  return context;
}

function assertExtensionBuilt() {
  const manifest = path.join(E2E_CONFIG.EXTENSION_PATH, "manifest.json");

  if (fs.existsSync(manifest)) return;

  throw new Error(
    `No build found at ${E2E_CONFIG.EXTENSION_PATH}. Run \`pnpm build\` first.`,
  );
}
