import { describe, expect, it } from "vitest";
import { safeNextPath } from "@/lib/utils/safe-next-path";

describe("safeNextPath", () => {
  it("keeps paths on this site, including query and hash", () => {
    expect(safeNextPath("/dashboard")).toBe("/dashboard");
    expect(safeNextPath("/gatherings/abc?tab=plan#dates")).toBe("/gatherings/abc?tab=plan#dates");
  });

  it("falls back when there's nothing usable", () => {
    expect(safeNextPath(undefined)).toBe("/dashboard");
    expect(safeNextPath(null)).toBe("/dashboard");
    expect(safeNextPath("")).toBe("/dashboard");
    expect(safeNextPath(["/past"])).toBe("/dashboard");
    expect(safeNextPath("/x".repeat(2000))).toBe("/dashboard");
  });

  it("uses a custom fallback", () => {
    expect(safeNextPath("https://evil.example", { fallback: "/" })).toBe("/");
  });

  it.each([
    ["absolute URL on another site", "https://evil.example/steal"],
    ["protocol-relative URL", "//evil.example"],
    ["backslash trick", "/\\evil.example"],
    ["encoded-looking backslash in path", "\\\\evil.example"],
    ["javascript: URL", "javascript:alert(1)"],
    ["data: URL", "data:text/html,hi"],
    ["relative path without a leading slash", "dashboard"],
    ["tab character", "/\t/evil.example"],
    ["newline", "/dashboard\n"],
  ])("rejects an open-redirect attempt: %s", (_label, input) => {
    expect(safeNextPath(input)).toBe("/dashboard");
  });

  it("never sends people back to the auth pages (a redirect loop)", () => {
    expect(safeNextPath("/login")).toBe("/dashboard");
    expect(safeNextPath("/signup?next=/past")).toBe("/dashboard");
  });

  describe("with the site's origin (email links)", () => {
    const origin = "http://localhost:3000";

    it("accepts absolute URLs on the same origin and returns just the path", () => {
      expect(safeNextPath("http://localhost:3000/dashboard", { origin })).toBe("/dashboard");
    });

    it("rejects other origins, including look-alikes", () => {
      expect(safeNextPath("http://localhost:3001/dashboard", { origin })).toBe("/dashboard");
      expect(safeNextPath("http://localhost:3000.evil.example/x", { origin })).toBe("/dashboard");
      expect(safeNextPath("https://evil.example/dashboard", { origin })).toBe("/dashboard");
    });
  });
});
