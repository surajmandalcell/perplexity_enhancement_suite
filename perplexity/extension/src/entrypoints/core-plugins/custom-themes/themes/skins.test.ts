import { describe, expect, it } from "vitest";

import {
  generateSkinCss,
  getSkin,
  SKINS,
} from "@/entrypoints/core-plugins/custom-themes/themes/skins";

describe("skins", () => {
  it("leaves the page alone when no skin is chosen", () => {
    expect(generateSkinCss("none")).toBe("");
    expect(generateSkinCss("nonsense")).toBe("");
  });

  it("scopes every rule to its own skin attribute", () => {
    for (const skin of SKINS) {
      const css = generateSkinCss(skin.id);
      if (!css) continue;

      // A skin that escapes its scope would repaint the page after the user
      // switched away from it.
      const scoped = css.split("\n").filter((line) => line.includes("body["));
      expect(scoped.length).toBeGreaterThan(0);
      for (const line of scoped) {
        expect(line).toContain(`data-cplx-skin="${skin.id}"`);
      }
    }
  });

  it("overrides the Perplexity tokens that carry the whole page", () => {
    // Repainting these repaints surfaces no selector here names. Missing one
    // is how a skin ends up with the previous theme's text colour showing
    // through, which reads as a bug rather than a mismatch.
    const required = [
      "--bg-base",
      "--bg-raised",
      "--surface-underlay",
      "--fg-primary",
      "--fg-secondary",
      "--accent-fg-primary",
      "--border-soft",
      "--border-medium",
      "--thread-content-width",
      "--pplx-sans",
      "--pplx-mono",
      "--skin-user-radius",
      "--skin-user-padding",
      "--skin-user-max-width",
      "--skin-turn-gap",
    ];

    for (const skin of SKINS.filter((s) => s.palette != null)) {
      const css = generateSkinCss(skin.id);
      for (const token of required) {
        expect(css, `${skin.id} is missing ${token}`).toContain(`${token}:`);
      }
    }
  });

  it("gives every skin a distinct ground so the picker reads as a range", () => {
    const grounds = SKINS.filter((s) => s.palette).map((s) =>
      s.palette!.ground.toLowerCase(),
    );
    const accents = SKINS.filter((s) => s.palette).map((s) =>
      s.palette!.accent.toLowerCase(),
    );

    // Two skins may share a ground, but never a ground and an accent.
    const pairs = grounds.map((g, i) => `${g}|${accents[i]}`);
    expect(new Set(pairs).size).toBe(pairs.length);
  });

  it("declares a colour scheme wherever it repaints the page", () => {
    for (const skin of SKINS) {
      if (skin.palette == null) continue;
      expect(skin.scheme, `${skin.id} has no scheme`).not.toBeNull();
    }
  });

  it("keeps the column widths the research verified", () => {
    // These were wrong in the first pass: Claude is 768 not 672, Gemini 760
    // not 660, Grok 704 not 752. Pinning them stops a plausible-looking
    // number drifting back in.
    const expected: Record<string, string> = {
      chatgpt: "768px",
      claude: "768px",
      gemini: "760px",
      grok: "704px",
      boysenberry: "768px",
    };

    for (const [id, column] of Object.entries(expected)) {
      expect(getSkin(id)?.palette?.column, id).toBe(column);
    }
  });

  it("gives Grok the asymmetric corner that only Grok has", () => {
    expect(getSkin("grok")?.palette?.userRadius).toBe("24px 24px 8px 24px");

    const others = SKINS.filter(
      (s) => s.palette != null && s.id !== "grok" && s.id !== "solarized",
    );

    for (const skin of others) {
      expect(
        skin.palette!.userRadius.trim().split(/\s+/).length,
        `${skin.id} should use a uniform radius`,
      ).toBe(1);
    }
  });

  it("exposes each skin by id", () => {
    for (const skin of SKINS) {
      expect(getSkin(skin.id)?.label).toBe(skin.label);
    }
    expect(getSkin("nope")).toBeUndefined();
  });
});
