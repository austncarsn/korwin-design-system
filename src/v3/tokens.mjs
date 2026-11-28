// Canonical, framework-independent color and foundation tokens.
export const palette = Object.freeze({
  "powder-white": "#F4FAFF", "powder-blue": "#BFD9F2",
  "cool-paper": "#F5F6F2", "signal-red": "#FF3838",
  "court-green": "#38734B", "pastel-yellow": "#F6E7A2",
  ink: "#151515", white: "#FFFFFF"
});

export const foundations = Object.freeze({
  "font-display": "'Bricolage Grotesque', 'Teachers', system-ui, sans-serif",
  "font-body": "'Teachers', system-ui, sans-serif",
  "font-mono": "'JetBrains Mono', ui-monospace, monospace",
  "space-1": "4px", "space-2": "8px", "space-3": "12px",
  "space-4": "16px", "space-5": "20px", "space-6": "24px",
  "space-8": "32px", "space-12": "48px", "space-16": "64px",
  "radius-sm": "4px", "radius-md": "8px",
  "duration-fast": "120ms", "duration-normal": "220ms",
  "ease-standard": "cubic-bezier(0.2, 0, 0, 1)"
});

export const themes = Object.freeze({
  light: Object.freeze({
    canvas: palette["cool-paper"], surface: palette["powder-white"],
    text: palette.ink, muted: "#505753", border: "#69746B",
    primary: "#B51E26", "on-primary": palette.white, "primary-hover": "#92171E",
    secondary: palette["powder-blue"], "on-secondary": palette.ink,
    "secondary-hover": "#ABCBE9", focus: "#235A37",
    success: "#235A37", "on-success": palette.white,
    error: "#B51E26", "on-error": palette.white,
    warning: palette["pastel-yellow"], "on-warning": palette.ink
  }),
  dark: Object.freeze({
    canvas: "#151515", surface: "#202521",
    text: "#F4FAFF", muted: "#B9C2BC", border: "#929F96",
    primary: "#FF7773", "on-primary": "#151515", "primary-hover": "#FFA29F",
    secondary: "#BFD9F2", "on-secondary": "#151515", "secondary-hover": "#D9E9F8",
    focus: "#B5E4B3", success: "#B5E4B3", "on-success": "#151515",
    error: "#FF7773", "on-error": "#151515",
    warning: "#F6E7A2", "on-warning": "#151515"
  })
});

export function themeVariables(mode) {
  if (!Object.hasOwn(themes, mode)) throw new Error("Unknown theme: " + mode);
  return Object.fromEntries([
    ...Object.entries(palette).map(([key, value]) => ["--color-" + key, value]),
    ...Object.entries(foundations).map(([key, value]) => ["--" + key, value]),
    ...Object.entries(themes[mode]).map(([key, value]) => ["--" + key, value])
  ]);
}

export function exportCss() {
  const block = (selector, mode) => selector + " {\n" +
    Object.entries(themeVariables(mode)).map(([key, value]) => "  " + key + ": " + value + ";").join("\n") + "\n}";
  return block(":root, [data-theme=light]", "light") + "\n\n" +
    block("[data-theme=dark]", "dark") + "\n";
}

export function luminance(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error("Expected a six-digit hex color");
  const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
export function contrast(a, b) {
  const first = luminance(a), second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}
export const textPairs = Object.freeze([
  ["text", "canvas"], ["text", "surface"], ["muted", "canvas"], ["muted", "surface"],
  ["on-primary", "primary"], ["on-primary", "primary-hover"],
  ["on-secondary", "secondary"], ["on-secondary", "secondary-hover"],
  ["on-success", "success"], ["on-error", "error"], ["on-warning", "warning"],
  ["error", "surface"], ["success", "surface"]
]);
