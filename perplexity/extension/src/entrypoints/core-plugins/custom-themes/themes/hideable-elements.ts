import dedent from "dedent";

/**
 * Page chrome the user can switch off.
 *
 * Zen mode already hid a couple of these, but only as one all-or-nothing
 * toggle bound to a hotkey. These are individual, persist with the theme, and
 * ship as plain CSS so nothing has to run on the page to apply them.
 *
 * Selectors mirror the ones in dom-selectors defaults. Perplexity's markup is
 * generated, so a selector going stale is expected: hiding is additive and a
 * miss leaves the element visible rather than breaking the page.
 */
export type HideableElementKey =
  | "sidebar"
  | "relatedQuestions"
  | "messageActions"
  | "answerTabs"
  | "homeWidgets"
  | "promoBanners"
  | "footerDisclaimer";

type HideableElement = {
  label: string;
  description: string;
  css: string;
};

export const HIDEABLE_ELEMENTS: Record<HideableElementKey, HideableElement> = {
  sidebar: {
    label: "Sidebar",
    description: "The left navigation rail",
    // The main column reclaims the width on its own; the padding companion
    // this used to carry matched nothing and was never needed.
    css: dedent`
      .w-sideBarWidth:has(> .group\\/sidebar) { display: none !important; }
    `,
  },
  relatedQuestions: {
    label: "Related questions",
    description: "Follow-up suggestions under the last answer",
    // Read off a live thread. The block is the last child of the turn column
    // and is the only thing in it carrying a top rule.
    css: dedent`
      .max-w-threadContentWidth > .border-t.border-subtlest {
        display: none !important;
      }
    `,
  },
  messageActions: {
    label: "Message actions",
    description: "Share, rewrite and rating buttons under each answer",
    css: dedent`
      [data-cplx-component="message-block-footer"] { display: none !important; }
    `,
  },
  answerTabs: {
    label: "Answer tabs",
    description: "The Answer / Links / Images row above each answer",
    css: dedent`
      [role="tablist"],
      .hideScroll:has(> [role="tablist"]) { display: none !important; }
    `,
  },
  homeWidgets: {
    label: "Home widgets",
    description: "Suggestion cards on the home screen",
    css: dedent`
      body[location="home"] .grid.grid-cols-2:has(> a[href*="/search/"]) {
        display: none !important;
      }
    `,
  },
  promoBanners: {
    label: "Promotions",
    description: "Upgrade prompts and announcement bars",
    css: dedent`
      .group\\/sidebar a[href*="/pro"],
      .group\\/sidebar a[href*="subscribe"],
      [class*="upsell"] { display: none !important; }
    `,
  },
  footerDisclaimer: {
    label: "Footer notices",
    description: "Small print under the composer",
    css: dedent`
      body[location="thread"] .fixed.bottom-0 .text-quiet:not(:has(button)) {
        display: none !important;
      }
    `,
  },
};

export function generateHiddenElementsCss(keys: HideableElementKey[]): string {
  const rules = keys
    .filter((key) => key in HIDEABLE_ELEMENTS)
    .map((key) => HIDEABLE_ELEMENTS[key].css);

  if (rules.length === 0) return "";

  return rules.join("\n");
}
