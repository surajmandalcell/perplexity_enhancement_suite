import { test } from "~/e2e/tests/smoke/fixtures";

/**
 * Not part of any automated run. `pnpm inspect` opens Perplexity with the
 * built extension loaded and the settings panel open, then hands control to
 * the Playwright Inspector so you can click around. Resume or close the
 * Inspector to end it.
 *
 * For an edit-and-see loop use `pnpm dev` instead, and load dist/chrome
 * through chrome://extensions once. CRXJS reloads it on save.
 */
test("inspect the settings panel", async ({ page, overlay }) => {
  test.setTimeout(0);

  await overlay.gotoPerplexity();
  await overlay.open();

  await page.pause();
});
