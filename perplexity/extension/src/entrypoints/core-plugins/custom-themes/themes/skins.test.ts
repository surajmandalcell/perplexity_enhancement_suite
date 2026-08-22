import { describe, expect, it } from "vitest";

import {
  MATERIAL_ICONS,
  PHOSPHOR_ICONS,
} from "@/entrypoints/core-plugins/custom-themes/themes/skin-icons";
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
    const colour = [
      "--bg-base",
      "--bg-raised",
      "--surface-underlay",
      "--fg-primary",
      "--fg-secondary",
      "--accent-fg-primary",
      "--border-soft",
      "--border-medium",
    ];

    // Geometry belongs to app skins alone. A palette that also set these was
    // moving the page, which is the one thing a palette must not do.
    const geometry = [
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

      for (const token of colour) {
        expect(css, `${skin.id} is missing ${token}`).toContain(`${token}:`);
      }

      for (const token of geometry) {
        if (skin.kind === "app") {
          expect(css, `${skin.id} is missing ${token}`).toContain(`${token}:`);
        } else {
          expect(css, `${skin.id} should not set ${token}`).not.toContain(
            `${token}:`,
          );
        }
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
    // Pinned so a plausible-looking number cannot drift back in.
    //
    // Claude is 736, not the 768 an earlier pass recorded: measured on a live
    // thread, the answer column is 736px and only the composer is 768px. This
    // token drives the message column, so it takes the narrower of the two.
    const expected: Record<string, string> = {
      chatgpt: "768px",
      claude: "736px",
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

  it("repaints every accent token, not only the foreground one", () => {
    // Perplexity fills primary buttons from --accent-bg-strong and tints
    // selections from --accent-bg-selection. Overriding only
    // --accent-fg-primary left the submit button teal under every skin, which
    // is most of why a skin used to read as "same page, new colours".
    const css = generateSkinCss("claude");

    for (const token of [
      "--accent-fg-primary",
      "--accent-fg-secondary",
      "--accent-bg-strong",
      "--accent-bg-soft",
      "--accent-bg-subtle",
      "--accent-bg-selection",
      "--accent-border-focus",
      "--accent-border-strong",
      "--border",
      "--pplx-answer",
    ]) {
      expect(css).toContain(`${token}:`);
    }

    expect(css).not.toContain("#016a71");
  });

  it("marks only the two measured clones as app skins", () => {
    // The chrome rules ride on this flag. A colour skin picking it up would
    // start hiding the Answer/Links tabs, which is removing a feature to
    // change a palette.
    //
    // Asserting the flag rather than the emitted CSS is deliberate: `?inline`
    // imports resolve to an empty string under vitest, so a check on the
    // stylesheet's text would pass whether or not it was wired up. The live
    // page is what proves the CSS lands.
    const app = SKINS.filter((skin) => skin.kind === "app").map((s) => s.id);

    expect(app).toEqual(["chatgpt", "claude"]);
  });

  it("keeps ChatGPT's fill separate from its link colour", () => {
    const css = generateSkinCss("chatgpt");

    expect(css).toContain("--accent-fg-primary: #2964aa");
    expect(css).toContain("--accent-bg-strong: #0d0d0d");
  });

  it("selects the icon symbol through any namespace", () => {
    // The single most important character in the icon CSS. 79 of the 80 <use>
    // elements on a thread carry href in the XLink namespace, so `[href=...]`
    // matches one icon out of eighty and reads, in the source, exactly like a
    // rule that works.
    const css = generateSkinCss("claude");

    expect(css).toContain('use[*|href="#pplx-icon-copy"]');
    expect(css).not.toContain('use[href="#pplx-icon-copy"]');
  });

  it("masks in currentColor so icons keep following the theme", () => {
    const css = generateSkinCss("chatgpt");

    expect(css).toContain("background-color: currentColor");
    expect(css).toContain("mask: url(");
    // Hiding the original is what stops the two glyphs stacking.
    expect(css).toContain("display: none");
  });

  it("swaps every mapped icon, and only for app skins", () => {
    const claude = generateSkinCss("claude");

    for (const name of Object.keys(MATERIAL_ICONS)) {
      expect(claude).toContain(`#pplx-icon-${name}"`);
    }

    expect(generateSkinCss("solarized")).not.toContain("pplx-icon-");
  });

  it("keeps the two icon sets in step", () => {
    // A name in one set and not the other would leave that skin drawing a
    // Tabler icon among its replacements, which reads worse than not swapping.
    expect(Object.keys(MATERIAL_ICONS).sort()).toEqual(
      Object.keys(PHOSPHOR_ICONS).sort(),
    );
  });

  it("gives the two app skins different glyphs", () => {
    expect(generateSkinCss("chatgpt")).not.toBe(generateSkinCss("claude"));
    expect(PHOSPHOR_ICONS.copy).not.toBe(MATERIAL_ICONS.copy);
  });

  it("lets a colour skin repaint and nothing else", () => {
    // The whole point of the split. Solarized used to narrow the answer
    // column and reshape the composer, because a palette was writing
    // --thread-content-width and the --skin-* geometry set.
    const css = generateSkinCss("solarized");

    for (const moved of [
      "--thread-content-width",
      "--skin-composer-radius",
      "--skin-user-bubble",
      "--skin-sidebar-width",
      "--skin-turn-gap",
      "--pplx-sans",
      "--pplx-answer",
      "font-size:",
      "max-width",
    ]) {
      expect(css).not.toContain(moved);
    }

    expect(css).toContain("--bg-base:");
    expect(css).toContain("--accent-bg-strong:");
  });

  it("gives an app skin the geometry a colour skin is denied", () => {
    const css = generateSkinCss("chatgpt");

    expect(css).toContain("--thread-content-width:");
    expect(css).toContain("--skin-composer-radius:");
    expect(css).toContain("--pplx-answer:");
  });

  it("emits a pre-paint copy that needs no runtime attribute", () => {
    // This is the whole fix for the flash. The ordinary build is scoped to
    // body[data-cplx-skin="<id>"], and that attribute is written by an async
    // loader after a storage read, so the stylesheet could be in the document
    // before first paint and still match nothing.
    const scoped = generateSkinCss("claude");
    const instant = generateSkinCss("claude", { scopeless: true });

    expect(scoped).toContain('body[data-cplx-skin="claude"]');
    expect(instant).not.toContain("data-cplx-skin");

    // Same palette either way; only the selector changes.
    expect(instant).toContain("--bg-base: #fcfcfb");
    expect(instant).toContain("html[data-color-scheme=\"dark\"] body");
  });

  it("renames the chrome to the target app's wording", () => {
    // Copying a layout means copying what it calls things. A sidebar reading
    // Computer / Artifacts / Customize is Perplexity's whatever its colours.
    const chatgpt = generateSkinCss("chatgpt");

    expect(chatgpt).toContain('a[href="/computer/artifacts"]');
    expect(chatgpt).toContain('content: "Canvas"');
    expect(chatgpt).toContain('content: "Customize ChatGPT"');
    expect(chatgpt).toContain('content: "Ask anything"');

    const claude = generateSkinCss("claude");

    // Claude has its own Artifacts, so that one keeps its name.
    expect(claude).toContain('content: "Artifacts"');
    expect(claude).toContain('content: "How can I help you today?"');
  });

  it("collapses a sidebar label but hides the placeholder's children", () => {
    // Two different mechanics, and using the wrong one is silent. The
    // placeholder's three rotating lines are absolutely positioned, so zeroing
    // the font collapses the container to nothing and the replacement never
    // paints.
    const css = generateSkinCss("chatgpt");

    expect(css).toMatch(/\.truncate \{\s*font-size: 0 !important;/);
    expect(css).toMatch(/select-none > \* \{\s*display: none !important;/);
  });

  it("leaves a colour skin's wording and structure alone", () => {
    // Three colour skins used to ship extraCss that repositioned the query and
    // prepended a glyph to it, which is a layout change wearing a palette's
    // name.
    const css = generateSkinCss("solarized");

    expect(css).not.toContain("content:");
    expect(css).not.toContain("padding-inline-start");
    expect(css).not.toContain("data-cplx-component");
  });
});
