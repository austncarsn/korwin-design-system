// Canonical, framework-independent color and foundation tokens.
export const palette = Object.freeze({
  "powder-white": "#F4FAFF",
  "cool-paper": "#F5F6F2",
  "ink": "#151515",
  "mid-gray": "#5C6360",
  "powder-blue": "#BFD9F2",
  "court-green": "#38734B",
  "pastel-yellow": "#F6E7A2",
  "signal-red": "#FF3838"
});

export const paletteGroups = Object.freeze([
  {
    "title": "Surfaces",
    "keys": [
      "powder-white",
      "cool-paper"
    ]
  },
  {
    "title": "Ink & borders",
    "keys": [
      "ink",
      "mid-gray"
    ]
  },
  {
    "title": "Court accents",
    "keys": [
      "powder-blue",
      "court-green",
      "pastel-yellow",
      "signal-red"
    ]
  }
].map(group => Object.freeze({ ...group, keys: Object.freeze(group.keys) })));

export const foundations = Object.freeze({
  "font-display": "'Korwyn Court Display', 'Bricolage Grotesque', 'Teachers', system-ui, sans-serif",
  "font-heading": "'Bricolage Grotesque', 'Teachers', system-ui, sans-serif",
  "font-body": "'Teachers', system-ui, sans-serif",
  "font-mono": "'JetBrains Mono', ui-monospace, monospace",
  "space-1": "4px", "space-2": "8px", "space-3": "12px",
  "space-4": "16px", "space-5": "20px", "space-6": "24px",
  "space-8": "32px", "space-12": "48px", "space-16": "64px",
  "radius-architectural": "2px", "stroke": "1px", "focus-width": "3px",
  "grain-opacity": "0.025", "metadata-tracking": "0.08em", "display-tracking": "-0.03em",
  "display-leading": "1.05",
  "duration-fast": "120ms", "duration-normal": "220ms",
  "ease-standard": "cubic-bezier(0.2, 0, 0, 1)",
  "ease-ball": "cubic-bezier(0.22, 1.25, 0.36, 1)"
});

export const themes = Object.freeze({
  light: Object.freeze({
  "canvas": palette['cool-paper'],
  "surface": palette['powder-white'],
  "text": palette.ink,
  "muted": palette['mid-gray'],
  "border": palette['mid-gray'],
  "hairline": "rgba(21,21,21,0.18)",
  "primary": palette['court-green'],
  "on-primary": "#FFFFFF",
  "primary-hover": "#235A37",
  "secondary": palette['powder-blue'],
  "on-secondary": palette.ink,
  "secondary-hover": "#ABCBE9",
  "focus": "#235A37",
  "success": "#235A37",
  "on-success": "#FFFFFF",
  "error": "#B51E26",
  "on-error": "#FFFFFF",
  "warning": palette['pastel-yellow'],
  "on-warning": palette.ink
}),
  dark: Object.freeze({
  "canvas": "#0E100F",
  "surface": "#171A18",
  "text": palette['powder-white'],
  "muted": "#B9C2BC",
  "border": "#929F96",
  "hairline": "rgba(255,255,255,0.10)",
  "primary": palette['court-green'],
  "on-primary": "#FFFFFF",
  "primary-hover": "#306742",
  "secondary": palette['powder-blue'],
  "on-secondary": palette.ink,
  "secondary-hover": "#D9E9F8",
  "focus": "#B5E4B3",
  "success": "#B5E4B3",
  "on-success": palette.ink,
  "error": "#FF7773",
  "on-error": palette.ink,
  "warning": palette['pastel-yellow'],
  "on-warning": palette.ink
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

// The badge describes a real foreground/background pair, not an assumed rating.
export function swatchContrast(background) {
  const candidates = [
    { name: 'Ink', foreground: palette.ink },
    { name: 'Powder white', foreground: palette['powder-white'] }
  ].map(candidate => ({ ...candidate, ratio: contrast(candidate.foreground, background) }));
  const best = candidates.reduce((a, b) => a.ratio >= b.ratio ? a : b);
  return { ...best, passes: best.ratio >= 4.5 };
}
