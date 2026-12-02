import { describe, expect, it } from "vitest";
import { langFromPath, monthLabel, ordinal, plainDate, shortDate, STRINGS } from "./index.js";

describe("dates and ordinals match the prototype", () => {
  it("formats short dates", () => {
    expect(shortDate("2026-12-19", "ca")).toBe("Ds. 19 des.");
    expect(shortDate("2026-12-19", "es")).toBe("Sáb. 19 dic.");
    expect(shortDate("2026-12-19", "en")).toBe("Sat 19 Dec");
    expect(shortDate("2026-11-28", "ca", { weekday: false })).toBe("28 nov.");
  });
  it("formats months and plain dates", () => {
    expect(monthLabel("2026-11", "ca")).toBe("Novembre 2026");
    expect(plainDate("2024-06-08", "ca")).toBe("8 juny 2024");
  });
  it("writes ordinals", () => {
    expect([1, 2, 3, 4, 8].map((n) => ordinal(n, "ca"))).toEqual(["1r", "2n", "3r", "4t", "8è"]);
    expect(ordinal(3, "es")).toBe("3.º");
    expect([1, 2, 3, 11, 22].map((n) => ordinal(n, "en"))).toEqual(["1st", "2nd", "3rd", "11th", "22nd"]);
  });
  it("reads the language from the path", () => {
    expect(langFromPath("/")).toBe("ca");
    expect(langFromPath("/es/matches")).toBe("es");
    expect(langFromPath("/en")).toBe("en");
    expect(langFromPath("/matches")).toBe("ca");
  });
});

describe("translations", () => {
  const keys = (o, p = "") => Object.entries(o).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v) ? keys(v, `${p}${k}.`) : [`${p}${k}`]);
  it("es and en have exactly the Catalan keys", () => {
    const ca = keys(STRINGS.ca).sort();
    expect(keys(STRINGS.es).sort()).toEqual(ca);
    expect(keys(STRINGS.en).sort()).toEqual(ca);
  });
});
