import { describe, expect, it } from "vitest";
import { resolveRelative } from "../src/util/path";

describe("resolveRelative", () => {
  it("returns a site-root-relative path from the 404 page", () => {
    expect(resolveRelative("404", "vectorscript/test")).toBe("/vectorscript/test");
  });

  it("keeps generating relative paths from regular pages", () => {
    expect(resolveRelative("notes/current", "vectorscript/test")).toBe("../vectorscript/test");
  });
});
