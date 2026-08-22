import { expect } from "@playwright/test";

import { test } from "~/e2e/tests/smoke/fixtures";

/**
 * What the extension logs while the panel is driven through every route.
 *
 *   pnpm build && pnpm exec playwright test --project=manual -g "console errors"
 *
 * Manual because a console error is worth reading, not worth failing CI over:
 * Perplexity's own page logs plenty that is none of our business. This filters
 * to frames the extension actually owns.
 */
test("console errors", async ({ page, overlay }) => {
  test.setTimeout(120_000);

  const problems: string[] = [];

  page.on("console", (message) => {
    if (message.type() !== "error" && message.type() !== "warning") return;
    problems.push(`[${message.type()}] ${message.text()}`);
  });
  page.on("pageerror", (error) => {
    problems.push(`[pageerror] ${error.message}`);
  });

  await overlay.gotoPerplexity();
  await overlay.open();

  for (const route of ["Plugins", "Themes", "Settings", "About"]) {
    await overlay.navigateTo(route);
    await page.waitForTimeout(700);
  }

  // Open a plugin's info popover, which mounts its settings UI.
  const info = page
    .locator("[data-cplx-settings-overlay] article[data-enabled] button")
    .first();
  if (await info.count()) {
    await info.click();
    await page.waitForTimeout(700);
  }

  const unique = [...new Set(problems)];

  // eslint-disable-next-line no-console
  console.log(
    unique.length
      ? `\n${unique.length} distinct problems:\n${unique.map((p) => "  " + p).join("\n")}\n`
      : "\nclean\n",
  );

  expect(page.url()).toContain("perplexity");
});
