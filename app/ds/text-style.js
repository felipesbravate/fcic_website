// Figma text style name -> CSS class generated in tokens/tokens.css.
// "Body/Medium/Bold" -> "t-body-m-b", "Label/Tiny" -> "t-label-xs", "Page header/XL" -> "t-page-header-xl"
const SIZE = { XLarge: "xl", Large: "l", Medium: "m", Small: "s", Tiny: "xs", XL: "xl", L: "l", M: "m", S: "s", XS: "xs", Giant: "giant" };

export function textStyleClass(name) {
  const [group, size, weight] = name.split("/");
  const slug = (x) => x.toLowerCase().replace(/\s+/g, "-");
  if (group === "Overline") return `t-overline-${size.toLowerCase()}`;
  // Styles without a size scale: "Brand/Wordmark/Mobile" -> t-brand-wordmark-mobile, "Display/Card number" -> t-display-card-number
  if (!SIZE[size]) return ["t", ...name.split("/")].map(slug).join("-");
  return `t-${group.toLowerCase().replace(/\s+/g, "-")}-${SIZE[size]}${weight === "Bold" ? "-b" : ""}`;
}
