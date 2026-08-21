import { normalizePath } from "@/utils/misc/normalize-path";

export const E2E_CONFIG = {
  /**
   * Headed by default, and not really optional: Chromium does not load
   * extensions in headless mode, so the whole suite fails without a window.
   * Kept as an env var only so it can be flipped when experimenting.
   */
  HEADLESS: process.env.HEADLESS === "true",
  /**
   * Leave unset to use Playwright's Chrome for Testing.
   * @see {@link import("~/e2e/utils/browser-setup").setupBrowser}
   */
  CHROME_PATH: process.env.CHROME_PATH,
  TEMP_CHROME_INSTANCES_DIR: normalizePath(
    process.env.TEMP_CHROME_INSTANCES_DIR ?? "./e2e/chrome-instances",
    process.cwd(),
  ),
  EXTENSION_PATH: normalizePath("dist/chrome", process.cwd()),
  PPLX_URL: "https://www.perplexity.ai/",
  /**
   * Off by default: the panel does not touch Perplexity's DOM, and the live
   * site brings a Cloudflare challenge with it.
   * @see {@link import("~/e2e/utils/stub-site").stubPerplexity}
   */
  LIVE_SITE: process.env.E2E_LIVE === "1",
  VIEWPORT: { width: 1600, height: 950 },
  TIMEOUTS: {
    HEADING_VISIBLE: 10000,
    /**
     * The content script waits on its async loader graph before mounting, and
     * Perplexity's own hydration runs first. Anything shorter is flaky.
     */
    CS_READY: 30000,
    OVERLAY: 15000,
  },
} as const;
