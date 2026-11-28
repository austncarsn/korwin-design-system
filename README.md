# Korwin Design System

A design system by Austin Carson for expressive, accessible digital products.

**Version 3.0 alpha** introduces a distinctive visual language inspired by editorial typography, tennis-court geometry and a restrained, high-contrast palette. The initial release focuses on a working foundation and component playground, not a published component package.

## Explore

- Color: powder white, powder blue, cool paper, signal red, court green, pastel yellow, ink and white.
- Typography: Bricolage Grotesque for display, Teachers for interface text, JetBrains Mono for technical details.
- Foundations: shared color and semantic tokens, spacing, radii, motion and light/dark themes.
- Components: primary, secondary, outline and disabled buttons; email-field validation and feedback.
- Tools: copy individual swatches, copy or download CSS custom properties, inspect calculated contrast ratios.

The original version 2 catalog remains available at `/?version=2`. Its generated CSS is loaded only with the legacy entry. Its original Figma source is [Korwin Design System](https://www.figma.com/design/iaPq3UauVMoa9M97uLwfGx/Korwin-Design-System).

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

Normal-text color pairs are tested against WCAG's 4.5:1 threshold. Focus and input-boundary color pairs are tested against 3:1 on the two theme surfaces. This is not a full WCAG compliance claim. The alpha uses native controls, explicit labels, keyboard focus and reduced-motion styling. Visual regression, browser interaction, responsive and assistive-technology checks remain release gates.

Google Fonts are loaded with system fallbacks. Self-hosting, a lockfile, component package extraction, Figma token synchronization and broader component coverage are future work.

## Contributing

Use a feature branch, update the canonical tokens rather than duplicating values, run tests and build, and review both themes. Keep the legacy implementation intact until migration is complete.

Copyright Austin Carson. No open-source license is asserted by this README.
