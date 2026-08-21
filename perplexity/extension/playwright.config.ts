import { defineConfig } from "@playwright/test";

/**
 * Extensions only load in a headed browser, and only through Playwright's
 * Chrome for Testing.
 * @see {@link import("./e2e/utils/browser-setup").setupBrowser}
 *
 * Every project brings its own persistent context, so the usual `browserName`
 * projects would just launch a browser nothing uses.
 */
export default defineConfig({
  testDir: "./e2e/tests",
  outputDir: "./e2e/results",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: process.env.CI
    ? [["github"], ["html", { outputFolder: "./e2e/playwright-report" }]]
    : [["list"], ["html", { outputFolder: "./e2e/playwright-report", open: "never" }]],

  // Perplexity is slow to hydrate and the content script waits on it.
  timeout: 90_000,
  expect: { timeout: 15_000 },

  use: {
    trace: "retain-on-failure",
    video: "retain-on-failure",
    screenshot: "only-on-failure",
  },

  projects: [
    {
      name: "smoke",
      testDir: "./e2e/tests/smoke",
    },
    {
      // Needs NEXT_AUTH_* cookies in .env.e2e.
      name: "pro",
      testDir: "./e2e/tests/pro",
    },
    {
      // Never part of an automated run: one test pauses for a human, the
      // other writes screenshots. Driven by `pnpm inspect` and `pnpm shot`.
      name: "manual",
      testDir: "./e2e/tests/manual",
    },
  ],
});
