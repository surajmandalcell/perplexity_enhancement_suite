import type { BrowserContext, Page } from "@playwright/test";
import { test as baseTest } from "@playwright/test";

import { E2E_CONFIG } from "~/e2e/config";
import { OverlayPage } from "~/e2e/pages/overlay.page";
import { setupBrowser } from "~/e2e/utils/browser-setup";
import { resetExtensionStorage } from "~/e2e/utils/extension-storage";
import { stubPerplexity } from "~/e2e/utils/stub-site";

type SmokeWorkerFixtures = {
  workerContext: BrowserContext;
  workerPage: Page;
};

type SmokeTestFixtures = {
  overlay: OverlayPage;
  /** Requests to hosts this extension should no longer touch. */
  externalRequests: string[];
};

/**
 * Signed-out fixtures sharing one browser and one page across the file.
 *
 * The browser is worker-scoped on purpose. A per-test context meant a fresh
 * load of perplexity.ai for every assertion, and a dozen of those back to back
 * earns a Cloudflare challenge, which then fails every test for a reason that
 * has nothing to do with the extension. One load, many assertions.
 *
 * `page` stays test-scoped because Playwright's own fixture is, but it hands
 * back the shared page rather than opening a new one.
 */
export const test = baseTest.extend<SmokeTestFixtures, SmokeWorkerFixtures>({
  workerContext: [
    async ({}, use, workerInfo) => {
      // One shared profile on purpose: a Cloudflare clearance earned by
      // `pnpm warmup` has to be visible to the suite and the screenshots.
      const context = await setupBrowser({ profile: "shared" });

      // The profile persists, so state the extension wrote last run is still
      // here. Tests that assert a first-open state need it gone.
      await resetExtensionStorage(context);

      // `warmup` exists to earn a Cloudflare clearance against the real site,
      // so stubbing it would report success while proving nothing.
      const isWarmup = workerInfo.project.name === "manual" &&
        process.env.E2E_WARMUP === "1";

      if (!E2E_CONFIG.LIVE_SITE && !isWarmup) {
        await stubPerplexity(context);
      }

      await use(context);
      await context.close();
    },
    { scope: "worker" },
  ],

  workerPage: [
    async ({ workerContext }, use) => {
      const page =
        workerContext.pages()[0] ?? (await workerContext.newPage());
      await use(page);
    },
    { scope: "worker" },
  ],

  page: async ({ workerPage }, use) => {
    await use(workerPage);
  },

  context: async ({ workerContext }, use) => {
    await use(workerContext);
  },

  overlay: async ({ workerPage }, use) => {
    await use(new OverlayPage(workerPage));
  },

  externalRequests: async ({ workerPage }, use) => {
    const seen: string[] = [];

    const onRequest = (request: { url: () => string }) => {
      const url = request.url();
      if (url.includes("cplx.app")) seen.push(url);
    };

    workerPage.on("request", onRequest);
    await use(seen);
    workerPage.off("request", onRequest);
  },
});

export { expect } from "@playwright/test";
