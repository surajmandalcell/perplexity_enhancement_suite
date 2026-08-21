import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";

import { E2E_CONFIG } from "~/e2e/config";

const OVERLAY = "[data-cplx-settings-overlay]";

/**
 * Drives the in-page settings panel. Every wait here is on a real condition
 * rather than a sleep, so a slow Perplexity boot shows up as a timeout naming
 * what was missing instead of a random failure further down.
 */
export class OverlayPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get root() {
    return this.page.locator(OVERLAY);
  }

  get panel() {
    return this.page.locator(`${OVERLAY} .cplx-overlay-panel`);
  }

  get backdrop() {
    return this.page.locator(`${OVERLAY} .cplx-overlay-backdrop`);
  }

  /** Loads Perplexity and waits for the content script to mount its root. */
  async gotoPerplexity(url: string = E2E_CONFIG.PPLX_URL) {
    await this.page.goto(url, { waitUntil: "domcontentloaded" });
    await this.waitForContentScript();
  }

  /**
   * Cloudflare serves an interstitial instead of the app when it does not like
   * the traffic. The content script deliberately refuses to run there, so
   * without this check the whole suite fails on a 30s wait for an element that
   * was never going to appear.
   */
  async assertNotChallenged() {
    const challenged = await this.page
      .getByRole("heading", { name: /security verification|just a moment/i })
      .isVisible()
      .catch(() => false);

    if (challenged) {
      throw new Error(
        "Cloudflare is challenging this browser, so perplexity.ai never loaded. " +
          "Wait a few minutes before running the suite again, or run it headed " +
          "with HEADLESS=false and clear the challenge by hand.",
      );
    }
  }

  async waitForContentScript() {
    await this.assertNotChallenged();

    await this.page
      .locator("#complexity-root")
      .waitFor({ state: "attached", timeout: E2E_CONFIG.TIMEOUTS.CS_READY })
      .catch(async (error: unknown) => {
        // The challenge can appear after the initial paint.
        await this.assertNotChallenged();
        throw error;
      });
  }

  /** Brings the panel back to closed without paying for a page load. */
  async reset() {
    if ((await this.root.count()) === 0) return;

    await this.closeWithEscape();
  }

  async open() {
    await this.page.keyboard.press("Alt+Comma");
    await this.waitForOpen();
  }

  async waitForOpen() {
    await expect(this.root).toHaveAttribute("data-state", "open", {
      timeout: E2E_CONFIG.TIMEOUTS.OVERLAY,
    });
    // The panel animates in; settled means the transform has landed.
    await expect
      .poll(() => this.panel.evaluate((el) => getComputedStyle(el).transform))
      .toBe("matrix(1, 0, 0, 1, 0, 0)");
  }

  async waitForClosed() {
    await expect(this.root).toHaveCount(0, {
      timeout: E2E_CONFIG.TIMEOUTS.OVERLAY,
    });
  }

  async closeWithEscape() {
    await this.page.keyboard.press("Escape");
    await this.waitForClosed();
  }

  async closeByClickingOutside() {
    // Well clear of the panel, which is pinned to the right edge.
    await this.page.mouse.click(60, Math.round(E2E_CONFIG.VIEWPORT.height / 2));
    await this.waitForClosed();
  }

  async closeWithButton() {
    await this.page.locator(`${OVERLAY} .cplx-overlay-close`).click();
    await this.waitForClosed();
  }

  /** Clicks a sidebar entry by its visible label, e.g. "Settings". */
  async navigateTo(label: string) {
    // About lives in the footer rather than the nav list.
    const link = this.page
      .locator(`${OVERLAY} a[data-active]`)
      .filter({ hasText: new RegExp(`^\\s*${label}\\s*$`, "i") })
      .first();

    await link.click();

    // `main` is always visible, so waiting on it proves nothing and the
    // screenshot catches whichever page was up before.
    await expect(link).toHaveAttribute("data-active", "true");
    await expect(this.page.locator(`${OVERLAY} main`)).toBeVisible();

    // Content fades in on a keyed wrapper; wait for it to settle so
    // screenshots do not catch it mid-rise.
    await expect
      .poll(() =>
        this.page
          .locator(`${OVERLAY} .cplx-route`)
          .evaluate((el) => getComputedStyle(el).opacity),
      )
      .toBe("1");
  }

  get pluginCards() {
    return this.page.locator(`${OVERLAY} article[data-enabled]`);
  }

  /** The plugin switches, in card order. */
  get pluginSwitches() {
    return this.page.locator(
      `${OVERLAY} [data-scope="switch"][data-part="root"]`,
    );
  }

  /** Category filter chips on the plugins page. */
  async filterByCategory(label: string) {
    await this.page
      .locator(`${OVERLAY} button[aria-pressed]`)
      .filter({ hasText: new RegExp(`^\\s*${label}`, "i") })
      .first()
      .click();
  }

  async searchPlugins(term: string) {
    const input = this.page.locator("#search-plugins");
    await input.fill("");
    await input.pressSequentially(term, { delay: 25 });
  }
}
