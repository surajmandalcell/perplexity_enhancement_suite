import fs from "node:fs";
import path from "node:path";

import { expect } from "@playwright/test";

import { E2E_CONFIG } from "~/e2e/config";
import { test } from "~/e2e/tests/smoke/fixtures";
import { DOM_SELECTORS } from "@/entrypoints/services/externals/cplx-api/versioned-remote-resources/dom-selectors/defaults";

/**
 * Which of the shared selectors still match anything.
 *
 *   pnpm warmup       once, to clear Cloudflare on the shared profile
 *   pnpm selectors    then, as often as you like
 *
 * A thread page exercises far more of the list than the home page does:
 *   E2E_THREAD_URL=https://www.perplexity.ai/search/... pnpm selectors
 *
 * Without the warmup, Cloudflare challenges the automated browser and the run
 * fails with that message rather than a selector report.
 *
 * Perplexity's markup is generated, so this file rots on their release
 * schedule rather than ours. A plugin whose anchor has gone does not throw and
 * does not log; it simply never mounts, which is indistinguishable from being
 * switched off. When 14 of 19 anchors were dead the extension still reported
 * every plugin as enabled.
 *
 * Not part of any automated run: it needs the real site, so it cannot be
 * green-or-red in CI without making CI depend on someone else's deploys.
 */
const OUT = path.resolve("e2e/selector-health.md");

/** Relative selectors (">div:first-child") only mean anything under a parent. */
const isStandalone = (selector: string) =>
  !selector.trimStart().startsWith(">") && !selector.includes("$");

function collect(node: unknown, trail: string[] = []): [string, string][] {
  if (typeof node === "string") {
    return isStandalone(node) ? [[trail.join("."), node]] : [];
  }

  if (node == null || typeof node !== "object") return [];

  return Object.entries(node).flatMap(([key, value]) =>
    collect(value, [...trail, key]),
  );
}

test("selector health", async ({ page, overlay }) => {
  test.skip(!E2E_CONFIG.LIVE_SITE, "needs the real site; set E2E_LIVE=1");
  test.setTimeout(120_000);

  await overlay.gotoPerplexity(
    process.env.E2E_THREAD_URL ?? E2E_CONFIG.PPLX_URL,
  );
  await page.waitForTimeout(4000);

  const entries = collect(DOM_SELECTORS);

  const counts = await page.evaluate(
    (pairs) =>
      pairs.map(([name, selector]) => {
        try {
          return [name, selector, document.querySelectorAll(selector).length];
        } catch {
          return [name, selector, -1];
        }
      }),
    entries,
  );

  const dead = counts.filter(([, , n]) => n === 0);
  const invalid = counts.filter(([, , n]) => n === -1);

  const rows = counts
    .map(([name, selector, n]) => {
      const state = n === -1 ? "INVALID" : n === 0 ? "DEAD" : `${n}`;
      return `| ${state} | \`${name}\` | \`${selector}\` |`;
    })
    .join("\n");

  fs.writeFileSync(
    OUT,
    `# Selector health\n\nPage: ${page.url()}\n\n` +
      `${counts.length} checked, ${dead.length} dead, ${invalid.length} invalid.\n\n` +
      `| matches | key | selector |\n|---|---|---|\n${rows}\n`,
  );

  // eslint-disable-next-line no-console
  console.log(
    `${dead.length}/${counts.length} selectors match nothing. Wrote ${OUT}`,
  );

  // The report is the deliverable; failing here would only hide it.
  expect(counts.length).toBeGreaterThan(0);
});
