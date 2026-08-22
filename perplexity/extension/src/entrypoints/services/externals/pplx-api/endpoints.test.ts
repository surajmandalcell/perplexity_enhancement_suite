import { execSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import {
  ENDPOINTS,
  PPLX_API_VERSION,
} from "@/entrypoints/services/externals/pplx-api/endpoints";

const SRC = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../..",
);

describe("pplx api endpoints", () => {
  it("keeps the API version in exactly one place", () => {
    // It used to be three literals and they drifted: the voice-over payload
    // sat a version behind for long enough that nobody noticed, and a payload
    // on the wrong version fails quietly rather than loudly.
    const hits = execSync(
      `grep -rn '"${PPLX_API_VERSION}"' ${JSON.stringify(SRC)} --include='*.ts' || true`,
      { encoding: "utf8" },
    )
      .split("\n")
      .filter(Boolean)
      .filter((line) => !line.includes("endpoints.test.ts"));

    expect(hits, `version literal duplicated:\n${hits.join("\n")}`).toHaveLength(
      1,
    );
    expect(hits[0]).toContain("endpoints.ts");
  });

  it("stamps the version onto every endpoint that takes one", () => {
    const urls: string[] = [];
    const walk = (node: unknown) => {
      if (typeof node === "string") {
        urls.push(node);
        return;
      }
      if (node && typeof node === "object") Object.values(node).forEach(walk);
    };
    walk(ENDPOINTS);

    const versioned = urls.filter((url) => url.includes("version="));

    expect(versioned.length).toBeGreaterThan(0);
    for (const url of versioned) {
      expect(url, url).toContain(`version=${PPLX_API_VERSION}`);
    }
  });

  it("points the model roster at the config call, not a bundled list", () => {
    expect(ENDPOINTS.MODELS.CONFIG).toContain("/rest/models/config/v2");
  });
});
