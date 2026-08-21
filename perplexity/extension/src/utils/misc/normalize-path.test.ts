import * as path from "path";

import { describe, expect, it } from "vitest";

import { normalizePath } from "@/utils/misc/normalize-path";

describe("normalizePath", () => {
  it("keeps an absolute path absolute", () => {
    // Regression: the leading slash used to be dropped, which turned
    // --load-extension into a relative path Chrome silently ignored.
    expect(normalizePath("dist/chrome", "/Users/me/project")).toBe(
      "/Users/me/project/dist/chrome",
    );
  });

  it("resolves a relative base against the cwd", () => {
    expect(normalizePath("dist/chrome", "./sub")).toBe(
      `${process.cwd()}/sub/dist/chrome`.split(path.sep).join("/"),
    );
  });

  it("collapses traversal segments", () => {
    expect(normalizePath("../out", "/a/b/c")).toBe("/a/b/out");
  });

  it("returns an already absolute path unchanged", () => {
    expect(normalizePath("/tmp/x", "/a/b")).toBe("/tmp/x");
  });

  it("falls back to the cwd with no base", () => {
    expect(normalizePath("x")).toBe(
      path.resolve(process.cwd(), "x").split(path.sep).join("/"),
    );
  });
});
