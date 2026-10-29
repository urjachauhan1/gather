import { describe, expect, it } from "vitest";
import { avatarColorFor } from "@/lib/utils/avatar-color";
import { bestFitDate } from "@/lib/utils/best-fit";

describe("avatarColorFor", () => {
  it("always gives the same user the same cover color", () => {
    const id = "6f1c2a7e-4b1d-4c8e-9a51-2f0d3e7b9c10";
    expect(avatarColorFor(id)).toBe(avatarColorFor(id));
  });

  it("only returns cover colors", () => {
    const ids = Array.from({ length: 50 }, (_, i) => `user-${i}`);
    for (const id of ids) {
      expect(["lavender", "sage", "butter", "blush"]).toContain(avatarColorFor(id));
    }
  });
});

describe("bestFitDate", () => {
  it("picks the most yes answers", () => {
    const best = bestFitDate([
      { id: "a", date: "2026-11-13", yes: 3, maybe: 3 },
      { id: "b", date: "2026-11-14", yes: 5, maybe: 0 },
    ]);
    expect(best?.id).toBe("b");
  });

  it("breaks a yes tie with the most maybes", () => {
    const best = bestFitDate([
      { id: "a", date: "2026-11-13", yes: 4, maybe: 0 },
      { id: "b", date: "2026-11-14", yes: 4, maybe: 2 },
    ]);
    expect(best?.id).toBe("b");
  });

  it("breaks a full tie with the earliest date", () => {
    const best = bestFitDate([
      { id: "late", date: "2026-11-20", yes: 2, maybe: 1 },
      { id: "early", date: "2026-11-13", yes: 2, maybe: 1 },
    ]);
    expect(best?.id).toBe("early");
  });

  it("returns undefined for no options", () => {
    expect(bestFitDate([])).toBeUndefined();
  });
});
