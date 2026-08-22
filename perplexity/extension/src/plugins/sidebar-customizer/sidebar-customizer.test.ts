import { describe, expect, it } from "vitest";

import {
  DEFAULT_ORDER,
  SIDEBAR_ENTRIES,
} from "@/plugins/sidebar-customizer/entries";
import {
  SIDEBAR_CUSTOMIZER_FALLBACK,
  SidebarCustomizerSettingsSchema,
} from "@/plugins/sidebar-customizer/schema";

const schema = SidebarCustomizerSettingsSchema;

describe("sidebar customizer", () => {
  it("keys every entry on an href, not a class name", () => {
    // The visible label is a sibling with only generated class names around
    // it. The href on the invisible anchor covering each row is the one stable
    // hook the sidebar offers.
    for (const entry of SIDEBAR_ENTRIES) {
      expect(entry.href.startsWith("/"), entry.key).toBe(true);
      expect(entry.label.length, entry.key).toBeGreaterThan(0);
    }

    const keys = SIDEBAR_ENTRIES.map((entry) => entry.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("starts with every entry shown, in declaration order", () => {
    const fallback = SIDEBAR_CUSTOMIZER_FALLBACK;

    expect(fallback.order).toEqual(DEFAULT_ORDER);
    expect(fallback.hidden).toEqual([]);
    expect(fallback.favourites).toEqual([]);
    expect(fallback.enabled).toBe(false);
  });

  it("accepts an order that has drifted from the known entries", () => {
    // Perplexity adds and removes sidebar rows. A stored order naming a row
    // that has gone, or missing one that has appeared, must still load: the
    // loader appends anything unknown rather than rejecting the settings.
    const parsed = schema.safeParse({
      enabled: true,
      order: ["projects", "a-row-that-no-longer-exists"],
      hidden: ["computer"],
      favourites: [{ href: "/search/abc", title: "A thread" }],
    });

    expect(parsed.success).toBe(true);
  });

  it("rejects a favourite without both fields", () => {
    expect(
      schema.safeParse({
        enabled: true,
        order: DEFAULT_ORDER,
        hidden: [],
        favourites: [{ href: "/search/abc" }],
      }).success,
    ).toBe(false);
  });
});
