import { describe, expect, it } from "vitest";

import {
  generateHiddenElementsCss,
  HIDEABLE_ELEMENTS,
  type HideableElementKey,
} from "@/entrypoints/core-plugins/custom-themes/themes/hideable-elements";

const KEYS = Object.keys(HIDEABLE_ELEMENTS) as HideableElementKey[];

describe("hideable elements", () => {
  it("reads icon symbols through any namespace", () => {
    // 79 of the 80 <use> elements on a thread carry href in the XLink
    // namespace, so a plain [href=...] matches almost nothing while reading
    // like a working rule.
    for (const key of KEYS) {
      const matches = HIDEABLE_ELEMENTS[key].css.match(/use\[[^\]]*href/g) ?? [];

      for (const match of matches) {
        expect(match, `${key} uses a namespace-blind href`).toContain("*|href");
      }
    }
  });

  it("never nests :has() inside :has()", () => {
    // Invalid CSS: Chrome drops the whole rule silently, so the element stays
    // visible and the checkbox looks broken for no discoverable reason.
    for (const key of KEYS) {
      const css = HIDEABLE_ELEMENTS[key].css;
      const nested = /:has\((?:[^()]|\([^()]*\))*:has\(/.test(css);

      expect(nested, `${key} nests :has()`).toBe(false);
    }
  });

  it("gives every entry a label, a description and a rule", () => {
    for (const key of KEYS) {
      const entry = HIDEABLE_ELEMENTS[key];

      expect(entry.label, key).toBeTruthy();
      expect(entry.description, key).toBeTruthy();
      expect(entry.css, key).toContain("display: none");
    }
  });

  it("emits only what was asked for, and nothing for an unknown key", () => {
    const css = generateHiddenElementsCss(["sidebarProjects"]);

    expect(css).toContain('a[href="/projects"]');
    expect(css).not.toContain("/computer/tasks");

    expect(
      generateHiddenElementsCss(["nope" as HideableElementKey]),
    ).toBe("");
    expect(generateHiddenElementsCss([])).toBe("");
  });
});
