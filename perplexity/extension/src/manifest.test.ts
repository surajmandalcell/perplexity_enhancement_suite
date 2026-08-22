import { describe, expect, it } from "vitest";

import manifest from "@/manifest";

const resourcesFor = (path: string) =>
  (manifest.web_accessible_resources ?? []).filter((entry) =>
    "resources" in entry
      ? entry.resources.some(
          (resource) => resource === path || path.endsWith(resource.replace("*", "")),
        )
      : false,
  );

describe("manifest", () => {
  it("keeps the permissions page reachable from perplexity.ai", () => {
    // Opened with window.open from the settings overlay, which runs on
    // perplexity.ai. An extension page that is not web-accessible to that
    // origin is refused with ERR_BLOCKED_BY_CLIENT, so every optional
    // permission becomes ungrantable: the button that asks for webNavigation,
    // the only way to stop the theme flash, opened a blocked tab.
    const entries = resourcesFor(
      "src/entrypoints/contexts/permissions-page/permissions.html",
    );

    expect(entries.length, "permissions.html is not web-accessible").toBe(1);

    const entry = entries[0];
    const matches = entry != null && "matches" in entry ? entry.matches : [];

    expect(matches.some((m) => m.includes("perplexity.ai"))).toBe(true);
  });

  it("asks for webNavigation only as an optional permission", () => {
    // It powers the pre-paint theme injection and nothing else, so it must
    // stay something the reader opts into.
    expect(manifest.permissions).not.toContain("webNavigation");
    expect(manifest.optional_permissions).toContain("webNavigation");
  });

  it("runs its content scripts at document_start", () => {
    // A theme applied after the page has painted is the flash.
    for (const script of manifest.content_scripts ?? []) {
      expect(script.run_at).toBe("document_start");
    }
  });
});
