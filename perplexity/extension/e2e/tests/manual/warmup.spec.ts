import { E2E_CONFIG } from "~/e2e/config";
import { test } from "~/e2e/tests/smoke/fixtures";

/**
 * `pnpm warmup` opens a real window on perplexity.ai and waits for the page to
 * be usable.
 *
 * Cloudflare challenges automated browsers on fingerprint, not just on volume,
 * so a cold profile can be blocked on its very first request. Clear the
 * challenge once here and the clearance cookie lands in the shared profile
 * that `pnpm e2e` and `pnpm shot` reuse.
 *
 * If the page loads on its own, this exits immediately and you did not need it.
 */
test("warm up the shared browser profile", async ({ page, overlay }) => {
  test.setTimeout(0);

  await page.goto(E2E_CONFIG.PPLX_URL, { waitUntil: "domcontentloaded" });

  console.log(
    "\n  Waiting for perplexity.ai to load. Solve the challenge if one appears.\n",
  );

  await page
    .locator("#complexity-root")
    .waitFor({ state: "attached", timeout: 0 });

  await overlay.open();

  console.log("\n  Profile warmed. `pnpm e2e` and `pnpm shot` will reuse it.\n");
});
