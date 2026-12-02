import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildTokensCss } from "../../scripts/build-tokens.mjs";
import { textStyleClass } from "./text-style.js";

const json = JSON.parse(readFileSync(new URL("./tokens/figma-tokens.json", import.meta.url), "utf8"));

describe("design tokens", () => {
  it("tokens.css is generated from figma-tokens.json (run npm run tokens)", () => {
    expect(readFileSync(new URL("./tokens/tokens.css", import.meta.url), "utf8")).toBe(buildTokensCss(json));
  });
  it("every semantic color points at a primitive", () => {
    for (const ref of Object.values(json.color)) expect(json.primitives).toHaveProperty([ref]);
  });
  it("maps Figma text style names to classes", () => {
    expect(textStyleClass("Heading/M")).toBe("t-heading-m");
    expect(textStyleClass("Body/Medium/Bold")).toBe("t-body-m-b");
    expect(textStyleClass("Body/Small/Regular")).toBe("t-body-s");
    expect(textStyleClass("Label/Tiny")).toBe("t-label-xs");
    expect(textStyleClass("Overline/Eyebrow")).toBe("t-overline-eyebrow");
    expect(textStyleClass("Display/Giant")).toBe("t-display-giant");
  });
});
