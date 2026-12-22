import { describe, expect, it } from "vitest";
import { resolveDirection } from "./index";

describe("document viewer direction", () => {
  it("keeps auto so mixed documents can follow content", () => {
    expect(resolveDirection("auto")).toBe("auto");
    expect(resolveDirection("AUTO")).toBe("auto");
  });

  it("maps rtl and falls back to ltr", () => {
    expect(resolveDirection("rtl")).toBe("rtl");
    expect(resolveDirection("ltr")).toBe("ltr");
    expect(resolveDirection(undefined)).toBe("ltr");
    expect(resolveDirection("sideways")).toBe("ltr");
  });
});
