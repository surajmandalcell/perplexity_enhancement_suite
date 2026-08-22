import { E2E_CONFIG } from "~/e2e/config";
import { expect, test } from "~/e2e/tests/smoke/fixtures";

// Serial, and one page load for the file: see the note in fixtures.ts about
// Cloudflare. Tests leave the panel closed rather than reloading.
test.describe.configure({ mode: "serial" });

test.describe("Settings overlay", () => {
  test.beforeAll(async ({ overlay }) => {
    await overlay.gotoPerplexity();
  });

  test.afterEach(async ({ overlay }) => {
    await overlay.reset();
  });

  test("mounts the content script on perplexity.ai", async ({ page }) => {
    await expect(page.locator("#complexity-root")).toBeAttached();
  });

  test("opens on Alt+Comma and lists plugins", async ({ overlay }) => {
    await overlay.open();

    await expect(overlay.pluginCards.first()).toBeVisible();
    expect(await overlay.pluginCards.count()).toBeGreaterThan(5);
  });

  test("closes on Escape", async ({ overlay }) => {
    await overlay.open();
    await overlay.closeWithEscape();
  });

  test("closes when clicking outside the panel", async ({ overlay }) => {
    await overlay.open();
    await overlay.closeByClickingOutside();
  });

  test("closes on the close button", async ({ overlay }) => {
    await overlay.open();
    await overlay.closeWithButton();
  });

  test("reopens after closing", async ({ overlay }) => {
    await overlay.open();
    await overlay.closeWithEscape();
    await overlay.open();
  });

  test("leaves the host page title alone", async ({ page, overlay }) => {
    const before = await page.title();
    await overlay.open();

    // React 19 hoists <title> to the document head, so a page component
    // rendering one would rename the user's Perplexity tab.
    await expect.poll(() => page.title()).toBe(before);
  });

  test("never calls the upstream CDN", async ({ overlay, externalRequests }) => {
    await overlay.open();
    await overlay.navigateTo("Settings");
    await overlay.navigateTo("Themes");

    expect(externalRequests).toEqual([]);
  });

  test("reaches every sidebar route", async ({ overlay, page }) => {
    await overlay.open();

    for (const label of ["Themes", "Settings", "About", "Plugins"]) {
      await overlay.navigateTo(label);
      await expect(page.locator("[data-cplx-settings-overlay]")).toHaveAttribute(
        "data-state",
        "open",
      );
    }
  });

  test("reopens on the route it was left on", async ({ overlay, page }) => {
    await overlay.open();
    await overlay.navigateTo("Themes");
    await overlay.closeWithEscape();

    await overlay.open();

    await expect(
      page
        .locator("[data-cplx-settings-overlay] a[data-active]")
        .filter({ hasText: /^\s*Themes\s*$/i }),
    ).toHaveAttribute("data-active", "true");

    // Leave the suite on the route the other tests assume.
    await overlay.navigateTo("Plugins");
  });

  test("shows each plugin once, not once per category", async ({
    overlay,
    page,
  }) => {
    await overlay.open();
    await overlay.navigateTo("Plugins");

    const names = await page
      .locator("[data-cplx-settings-overlay] article[data-enabled] h3")
      .allTextContents();

    expect(names.length).toBeGreaterThan(5);
    // Featured plugins are also declared under a utility heading, so before
    // the buckets deduped, the same card rendered twice on one screen.
    expect(new Set(names).size).toBe(names.length);
  });

  test("narrows to one category from the filter chips", async ({
    overlay,
    page,
  }) => {
    await overlay.open();

    const total = await overlay.pluginCards.count();
    await overlay.filterByCategory("Thread");

    // Filtering is a React re-render, so poll rather than read once.
    await expect.poll(() => overlay.pluginCards.count()).toBeLessThan(total);
    expect(await overlay.pluginCards.count()).toBeGreaterThan(0);

    // A plugin can belong to several categories; it must still appear once.
    const names = await page
      .locator("[data-cplx-settings-overlay] article[data-enabled] h3")
      .allInnerTexts();
    expect(new Set(names).size).toBe(names.length);

    await overlay.filterByCategory("All");
    await expect.poll(() => overlay.pluginCards.count()).toBe(total);
  });

  test("filters the plugin list as you type", async ({ overlay }) => {
    await overlay.open();

    const total = await overlay.pluginCards.count();
    await overlay.searchPlugins("code");

    await expect.poll(() => overlay.pluginCards.count()).toBeLessThan(total);
    expect(await overlay.pluginCards.count()).toBeGreaterThan(0);
  });

  test("a toggled plugin survives a page reload", async ({
    overlay,
    page,
  }) => {
    await overlay.open();

    const toggle = overlay.pluginSwitches.first();
    const before = await toggle.getAttribute("data-state");

    await toggle.click();
    await expect(toggle).not.toHaveAttribute("data-state", before ?? "");

    const after = await toggle.getAttribute("data-state");

    await overlay.closeWithEscape();
    await page.reload({ waitUntil: "domcontentloaded" });
    await overlay.waitForContentScript();
    await overlay.open();

    await expect(overlay.pluginSwitches.first()).toHaveAttribute(
      "data-state",
      after ?? "",
    );
  });

  test("opens onboarding once when the install marker is present", async ({
    overlay,
    page,
  }) => {
    await overlay.gotoPerplexity(`${E2E_CONFIG.PPLX_URL}?cplx-onboarding=1`);

    await overlay.waitForOpen();
    // The marker is stripped so a reload does not reopen onboarding.
    expect(page.url()).not.toContain("cplx-onboarding");
  });
});
