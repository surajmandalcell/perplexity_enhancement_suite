import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { describe, expect, it } from "vitest";

/**
 * Read from disk rather than imported.
 *
 * `?inline` resolves to an empty string under vitest, so asserting on the
 * imported value would pass whatever the stylesheet said.
 */
const css = readFileSync(
  path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "assets/skins/_app-chrome.css",
  ),
  "utf8",
);

/** Strips comments so prose about a selector is not read as a selector. */
const code = css.replace(/\/\*[\s\S]*?\*\//g, "");

describe("_app-chrome.css", () => {
  it("never nests :has() inside :has()", () => {
    // Invalid CSS. Chrome drops the whole rule with no warning, so the skin
    // silently changes nothing while the source reads like it works. Three
    // attempts at the composer rules shipped this before it was caught.
    for (const selector of code.split("{")) {
      const opens = selector.split(":has(");
      if (opens.length < 3) continue;

      // More than one :has( in the same selector is only a problem when one
      // encloses the other, so count depth rather than occurrences.
      let depth = 0;
      let maxHasDepth = 0;
      let inHas = 0;

      for (let i = 0; i < selector.length; i++) {
        if (selector.startsWith(":has(", i)) {
          inHas++;
          maxHasDepth = Math.max(maxHasDepth, inHas);
          depth++;
          i += 4;
          continue;
        }
        if (selector[i] === "(") depth++;
        if (selector[i] === ")") {
          depth--;
          if (inHas > 0 && depth < inHas) inHas--;
        }
      }

      expect(maxHasDepth, `nested :has() in: ${selector.trim()}`).toBeLessThan(
        2,
      );
    }
  });

  it("reads icon symbols through any namespace", () => {
    // 79 of the 80 <use> elements on a thread carry href in the XLink
    // namespace, so a plain [href=...] matches one icon out of eighty.
    const hrefMatches = code.match(/use\[[^\]]*href/g) ?? [];

    expect(hrefMatches.length).toBeGreaterThan(0);
    for (const match of hrefMatches) {
      expect(match).toContain("*|href");
    }
  });

  it("keeps the plus button while removing the tool group", () => {
    // The rule works by excluding any ancestor that also holds the plus icon.
    // Without the :not(), it walks up and takes the whole left-hand row.
    const flat = code.replace(/\s+/g, " ");

    expect(flat).toContain('use[*|href="#pplx-icon-search"]');
    expect(flat).toContain(
      ':not( :has(use[*|href="#pplx-icon-custom-plus-large"]) )',
    );
  });
});
