import { expect } from "@playwright/test";

import { test } from "~/e2e/tests/smoke/fixtures";

/** Why the panel sometimes never finishes loading. */
test("panel stall", async ({ page, overlay }) => {
  test.setTimeout(90_000);

  const lines: string[] = [];
  page.on("console", (m) => lines.push(`[${m.type()}] ${m.text()}`));
  page.on("pageerror", (e) => lines.push(`[pageerror] ${e.message}\n${e.stack}`));

  await page.addInitScript(() => {
    window.addEventListener("unhandledrejection", (event) => {
      // eslint-disable-next-line no-console
      console.error(
        "[unhandledrejection]",
        String((event.reason as Error)?.stack ?? event.reason),
      );
    });
  });

  await overlay.gotoPerplexity();

  const started = Date.now();
  await overlay.open();
  await page
    .locator("[data-cplx-settings-overlay] article[data-enabled]")
    .first()
    .waitFor({ timeout: 30_000 });
  const elapsed = Date.now() - started;

  const stillLoading = await page
    .locator("[data-cplx-settings-overlay] main")
    .evaluate((el) => el.textContent?.trim().slice(0, 60) ?? "");

  const cards = await page
    .locator("[data-cplx-settings-overlay] article[data-enabled]")
    .count();

  // eslint-disable-next-line no-console
  console.log(
    `\nfirst card after ${elapsed}ms\ncards=${cards}\nmain="${stillLoading}"\n\n${[...new Set(lines)].join("\n")}\n`,
  );

  expect(cards).toBeGreaterThan(0);
});
