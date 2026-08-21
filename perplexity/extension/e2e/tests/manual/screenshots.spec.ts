import fs from "node:fs";
import path from "node:path";

import { test } from "~/e2e/tests/smoke/fixtures";

/**
 * `pnpm shot` writes one screenshot per sidebar route in both colour schemes,
 * so a visual change can be looked at rather than guessed about.
 */
const ROUTES = [
  "All plugins",
  "Thread",
  "Themes",
  "Settings",
  "Release notes",
  "About",
] as const;
// The panel is light only by design, so one pass is the whole story.
const SCHEMES = ["light"] as const;

const OUT_DIR = path.resolve("e2e/screenshots");

for (const scheme of SCHEMES) {
  test(`screenshots (${scheme})`, async ({ page, overlay }) => {
    fs.mkdirSync(OUT_DIR, { recursive: true });

    await overlay.gotoPerplexity();

    // The panel inherits the host page's scheme rather than setting its own.
    await page.evaluate((value) => {
      document.documentElement.setAttribute("data-color-scheme", value);
    }, scheme);

    await overlay.open();

    for (const route of ROUTES) {
      await overlay.navigateTo(route);

      const name = `${route.toLowerCase().replace(/\s+/g, "-")}-${scheme}.png`;
      await page.screenshot({ path: path.join(OUT_DIR, name) });
    }
  });
}
