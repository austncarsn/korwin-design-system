# Korwyn Design System

A design system by Austin Carson for expressive, accessible digital products.

**Version 3.0 alpha** introduces a distinctive visual language inspired by editorial typography, tennis-court geometry and a restrained, high-contrast palette. The initial release focuses on a working foundation and component playground, not a published component package.

## Explore

- Color: powder white and cool paper (surfaces), ink and mid-gray (ink and borders), powder blue, court green, pastel yellow and signal red (court accents).
- Typography: Korwyn Court Display for brand and hero typography, Bricolage Grotesque for section headings, Teachers for interface text, JetBrains Mono for technical details.
- Foundations: shared color and semantic tokens, spacing, radii, motion and light/dark themes.
- Components: primary, secondary, outline and disabled buttons; email-field validation and feedback.
- Tools: copy individual swatches, copy or download CSS custom properties, inspect calculated contrast ratios.

The original version 2 catalog remains available at `/?version=2`. Its generated CSS is loaded only with the legacy entry. Its original Figma source is [Korwin Design System](https://www.figma.com/design/iaPq3UauVMoa9M97uLwfGx/Korwin-Design-System).

## Visual grammar

- Architectural geometry: all rectangular components use a 2px radius and 1px structural strokes. The circular ball and status dot are intentional geometric exceptions. Focus outlines are 3px for visibility.
- Type: Korwyn Court Display and Bricolage Grotesque display text use -0.03em tracking and 1.05 leading. JetBrains Mono metadata uses tabular numerals and uppercase tracking; Teachers is reserved for readable content and functional actions.
- Color: court green is the primary action, signal red is limited to a 6px status dot and a small reference chip. Accessible error and focus colors are separate semantic tokens.
- Specimen: the hero stays on light cool paper in both themes. Its header uses a hairline, the court uses non-scaling 1px vector strokes, and both surfaces use 2.5% grain. Two equal-width navigation links align with the court. The ball responds to pointer hover and keyboard focus, with movement disabled for reduced-motion users.
- Dark theme: #0E100F canvas, #171A18 surfaces, translucent white structural borders and separate high-contrast control borders.
- Swatch badges compute the stronger contrast against Ink or Powder white and show the actual foreground name and AA result. The red reference chip's badge describes the theoretical color pair without filling the tile red.

## Korwyn Court Display

An original uppercase geometric typeface with chamfered counters, squared terminals and a 1000 UPM grid. The font contains 46 glyphs (including space and .notdef) and maps 71 characters, including lowercase-to-uppercase aliases. This is a display alpha, not a multilingual or body-text family. Optical kerning, true lowercase, additional punctuation and expanded language coverage remain future work.

The original vector outlines and deterministic TrueType generator live in `scripts/build-display.mjs`. Run `npm run font:build` to generate the local web font. Node's built-in APIs are sufficient; no external font-generation dependency is required. The dev and production build scripts generate it automatically. The generated binary is ignored by Git, and the source is versioned.

## Local development

Node.js 22 recommended.

```sh
npm install
npm test
npm run dev
npm run build
npm run preview
```

Vite writes the production build to `build/`. Dependency versions for the legacy catalog are retained. A lockfile still needs to be generated and reviewed in a working Node/npm environment.

## Architecture

```text
src/
  main.tsx              Application entry and version selection
  v3/
    tokens.mjs          Canonical theme data, CSS export, contrast calculation
    Korwin.tsx          Interactive design system playground
    styles.css         Responsive visual system
  legacy.tsx           Version 2 entry
  App.tsx              Preserved version 2 catalog
  components/          Preserved version 2 components
  index.css            Preserved generated version 2 CSS
tests/
  tokens.test.mjs       Foundation and contrast unit tests
```

## Accessibility and quality

Normal-text color pairs are tested against WCAG's 4.5:1 threshold. Focus, input and error-boundary color pairs are tested against 3:1 on the two theme surfaces. The swatch grouping, badge calculations, and foundation contracts have dedicated unit tests. This is not a full WCAG compliance claim. The alpha uses native controls, explicit labels, keyboard focus and reduced-motion styling. Visual regression, browser interaction, responsive and assistive-technology checks remain release gates.

The original display font is built locally; supporting Google Fonts load with system fallbacks. Self-hosting supporting fonts, a lockfile, component package extraction, Figma token synchronization and broader component coverage are future work.

## Contributing

Use a feature branch, update the canonical tokens rather than duplicating values, run tests and build, and review both themes. Keep the legacy implementation intact until migration is complete.

Copyright Austin Carson. No open-source license is asserted by this README.
