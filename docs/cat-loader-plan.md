# Cat Loader Component Plan

## Objective

Create a reusable JavaScript loader component that depicts a cat with a soft, round halo around its head while the cat rotates its hind paw in a circular motion as if trying to scratch itself. The loader should be lightweight, framework-agnostic (vanilla JS + CSS), and embeddable in any page/module.

## User Stories

### Story 1: As a product designer, I want the loader to communicate "loading" through a playful cat animation so that users feel engaged during wait times.

- Acceptance Criteria:
  - Loader displays a cartoon-style cat head with a soft halo at all supported sizes.
  - Cat's hind paw continuously circles as if scratching itself until loading completes.
  - Component is themeable (colors, size, light/dark mode) without editing source files.
  - Component automatically adapts to user's preferred color scheme (light/dark mode).

### Story 2: As an engineer, I want a reusable loader API so that I can mount, customize, and tear it down programmatically.

- Acceptance Criteria:
  - Component is available as both a web component (`<cat-loader>`) and a factory function (`CatLoader()`).
  - Component exposes methods to start, stop, destroy, and update label text.
  - Loader can be instantiated multiple times on the same page with isolated state.
  - Component honors `prefers-reduced-motion` settings automatically.
  - Web component supports declarative HTML attributes and JavaScript property access.

### Story 3: As an accessibility specialist, I need the loader to communicate status to assistive technologies so that screen-reader users aren’t left waiting without context.

- Acceptance Criteria:
  - Loader wrapper includes `role="status"` and descriptive text.
  - Visual focus order is not disrupted when loader appears or disappears.
  - Users can pause or reduce animation intensity via configuration or OS-level settings.

### Story 4: As a front-end platform engineer, I need framework-specific wrappers so our teams using Angular, Vue, and React can integrate the loader without manual glue code.

- Acceptance Criteria:
  - Provide lightweight wrapper components for React, Vue 3, and Angular that internally use the factory API or web component.
  - Wrapper components expose the same props/config options as the core loader (size, theme, label, etc.).
  - Wrappers ship with tree-shakeable builds and TypeScript definitions.
  - Documentation includes install and usage examples for each framework.

### Story 5: As a design systems lead, I need a formal token and CSS custom property contract so teams can theme the loader consistently across products.

- Acceptance Criteria:
  - Implement everything defined in the `Design Tokens & CSS Contracts` section (multi-format tokens, CSS vars, runtime helper).
  - Tokens follow W3C Design Tokens naming/versioning guidance and changes are documented in release notes.
  - Provide validation tooling/documentation so downstream teams can safely override tokens.

### Story 6: As a documentation writer, I need CSS override contracts so host apps using CSS Modules or Shadow DOM can safely integrate the loader without style leaks.

- Acceptance Criteria:
  - Follow the `Style Overrides & Encapsulation` guidance: CSS import contract, overrideable custom properties, and `useShadowDom` option.
  - Provide examples for both CSS Modules and Shadow DOM usage in docs/demo.
  - Ensure tests cover both light DOM and Shadow DOM paths.

### Story 7: As a platform reliability engineer, I need analytics hooks and error handling so we can observe loader performance and recover gracefully from failures.

- Acceptance Criteria:
  - Implement the `Telemetry, Analytics & Error Handling` requirements (standard events, instrumentation API, perf marks, fallback paths).
  - Provide documentation snippets for routing events to observability platforms.
  - Ensure all error scenarios emit telemetry for dashboards.

### Story 8: As a UX designer, I need print-safe behavior and static fallbacks so the loader doesn’t clutter printed pages or no-JS contexts.

- Acceptance Criteria:
  - Deliver the behaviors documented in `Print & Static Fallbacks` (print styles, fallback assets, extra media queries, host guidance).
  - Showcase the fallback mode in docs/demo for stakeholders to test.

### Story 9: As a QA engineer, I need CI coverage that includes Playwright visual regression tests to catch animation or theming regressions before release.

- Acceptance Criteria:
  - CI/CD pipeline step defined in `CI/CD Pipeline` + `Testing & Validation` sections executes Playwright screenshot tests.
  - PRs surface diff artifacts and teams follow documented process to update baselines.

### Story 10: As an operations lead, I need a release quality gate checklist so every publish meets lint, test, accessibility, and documentation standards.

- Acceptance Criteria:
  - Releases must satisfy the `Release Quality Checklist` section (tests, a11y, bundle budgets, docs, npm pack check).
  - The checklist is enforced via `prepublishOnly` script or CI stage with documented waiver process.

## Gherkin Scenarios

### Scenario 1: Halo and paw animation render correctly

```
Given the Cat Loader is mounted with default options
When the loader becomes visible
Then a halo must appear around the cat's head
And the hind paw must rotate in a circular scratching motion until the loader stops
```

### Scenario 2: Loader customization via configuration

```
Given the Cat Loader is instantiated with size 160px and a custom halo color
When the loader renders
Then the overall footprint must be 160px wide and tall
And the halo must use the provided color value
```

### Scenario 3: Reduced motion compliance

```
Given the user prefers reduced motion
When the Cat Loader is mounted
Then the loader must slow or disable non-essential animations
And the halo pulse must be minimized while maintaining visibility
```

### Scenario 4: Accessibility announcement

```
Given the Cat Loader is active on a page
When a screen reader encounters the loader
Then it must announce the loading status text exactly once
And subsequent announcements must occur only when the label text changes
```

### Scenario 5: Dark/light mode theme detection

```
Given the user's system prefers dark color scheme
When the Cat Loader is mounted with theme set to 'auto'
Then the loader must render with dark theme colors
And the wrapper must have the 'cat-loader--dark' class
```

### Scenario 6: Manual theme override

```
Given the Cat Loader is instantiated with theme set to 'light'
When the user's system prefers dark color scheme
Then the loader must render with light theme colors regardless of system preference
And the wrapper must have the 'cat-loader--light' class
```

### Scenario 7: Web component declarative usage

```
Given a page contains the HTML tag '<cat-loader size="120" theme="auto"></cat-loader>'
When the page loads
Then the loader must render with size 120px
And the loader must detect and apply the appropriate theme
And the loader must start animating automatically
```

### Scenario 8: Factory function programmatic usage

```
Given a developer calls 'CatLoader("#container", { size: 160, label: "Loading..." })'
When the function executes
Then a loader instance must be created in the target container
And the loader must have size 160px
And the label must display "Loading..."
And the instance must return an object with start(), stop(), and destroy() methods
```

### Scenario 9: Web component attribute updates

```
Given a page contains '<cat-loader id="loader"></cat-loader>'
When JavaScript sets 'document.getElementById("loader").theme = "dark"'
Then the loader must update to dark theme immediately
And the wrapper must have the 'cat-loader--dark' class
```

## Visual Concept

1. **Cat body/head**: Cartoon-style silhouette with rounded, playful shapes; exaggerated features (large head, expressive ears, simple geometric forms) for friendly, approachable appearance. Focus on head, torso, hind leg, and tail for clarity at small sizes.
2. **Halo**: Soft circular glow surrounding the head; subtly pulsates to convey softness. Color adapts to light/dark theme.
3. **Hind paw**: Separate layer (SVG group or absolutely positioned div) rotating around the hip joint to mimic a scratching loop. Cartoon-style rounded paw shape.
4. **Background**: Transparent so the loader works on any backdrop; optional dim overlay wrapper for full-screen variant.
5. **Color Scheme**: Cartoon aesthetic with vibrant but accessible colors. Supports automatic dark/light mode detection and manual theme override.

## Design Tokens & CSS Contracts

- **Token Categories**:
  - **Color**: `color.cat.fur.primary`, `color.cat.fur.shadow`, `color.halo.glow`, `color.bg.overlay`, with light/dark values.
  - **Spacing**: `space.xs (4px)`, `space.sm (8px)`, `space.md (12px)`, `space.lg (16px)` used for offsets, padding, label gaps.
  - **Radii**: `radius.circle (999px)` for halo/head, `radius.soft (12px)` for paw joints, `radius.badge (24px)` for labels.
  - **Motion**: `motion.duration.fast (400ms)`, `motion.duration.medium (650ms)`, `motion.easing.elastic (cubic-bezier(.34,1.56,.64,1))`.
  - **Typography**: `font.family.display`, `font.size.label`, `font.weight.label`.
- **CSS Custom Property Contracts** (set on `:root`, override via theme class):
  - `--cat-fur`, `--cat-fur-shadow`, `--cat-halo`, `--cat-background`
  - `--cat-space-xs`, `--cat-space-sm`, `--cat-space-md`, `--cat-space-lg`
  - `--cat-radius-circle`, `--cat-radius-soft`
  - `--cat-motion-duration`, `--cat-motion-ease`
  - `--cat-label-font`, `--cat-label-size`
- **Token Delivery**:
  - Provide `tokens.json` (for design tools) and `tokens.css` (custom property definitions).
  - Document mapping between design tokens and CSS vars so host apps can override them without rebuilding.
  - Expose helper function `applyCatLoaderTheme(tokens)` for runtime overrides (e.g., theme packs).

## Style Overrides & Encapsulation

- **CSS Override Contract**: Document required `@import '@cat-loader/core/dist/cat-loader.css'` plus list of supported custom properties to tweak layout, halo color, etc., ensuring overrides happen via CSS vars rather than editing source files.
- **CSS Modules / CSS-in-JS**: Provide guidance for forwarding custom properties to `:root` or wrapper elements when using scoped styles. Include examples for React CSS Modules and styled-components.
- **Shadow DOM Option**: Offer `useShadowDom: boolean` (default `false`) for the web component. When enabled:
  - Attach `shadowRoot` in `constructor`, inject template + scoped styles.
  - Document benefits (style isolation) and trade-offs (slight perf cost for 50+ instances).
  - Explain slot behavior (`<slot name="label">`, `<slot name="icon">` future support) and debugging tips.
- **Light DOM Mode**: Recommend default mode for performance; explain how host apps can avoid collisions by namespacing classes if Shadow DOM is off.
- **Testing Guidance**: Outline how to write tests for both modes (shadow vs. light) to ensure consistent behavior.

## Component Structure

### Dual API Support

The component will be available in two forms:

1. **Web Component (Custom Element)**: `<cat-loader>` HTML tag for declarative usage
2. **Factory Function**: `CatLoader(container, options)` for programmatic usage

Both APIs share the same underlying implementation and configuration options.

### Internal DOM Structure

- Wrapper (`div.cat-loader`) with theme class (`cat-loader--light` or `cat-loader--dark`)
- SVG or inline elements for cat body/head (cartoon-style shapes)
- Halo element (`div.cat-loader__halo`)
- Paw element (`div.cat-loader__paw`)
- Optional text slot (`div.cat-loader__label`)

### Configuration Options

- `size` (px): Overall loader dimensions
- `theme`: `'auto'` (default, detects via `prefers-color-scheme`), `'light'`, or `'dark'`
- `colorPalette`: Optional override for primary fur hue and halo color
- `animationSpeed`: Multiplier for animation duration (default: 1.0)
- `label`: Text displayed below loader
- `ariaLabel`: Accessibility label for screen readers

### Web Component API

- **Tag name**: `<cat-loader>`
- **Attributes** (all optional, map to config options):
  - `size`: Number (e.g., `size="120"`)
  - `theme`: String (`"auto"`, `"light"`, or `"dark"`)
  - `animation-speed`: Number (e.g., `animation-speed="1.5"`)
  - `label`: String (text content)
  - `aria-label`: String (accessibility label)
- **Properties**: All config options accessible as JavaScript properties
- **Methods**: `start()`, `stop()`, `destroy()`, `setLabel(text)`, `setTheme(theme)`
- **Events**: `cat-loader-start`, `cat-loader-stop` (custom events for lifecycle)

### Factory Function API

- **Function**: `CatLoader(container, options)`
- **Parameters**:
  - `container`: HTMLElement or CSS selector string (target container)
  - `options`: Configuration object (all options optional)
- **Returns**: Instance object with methods: `start()`, `stop()`, `destroy()`, `setLabel(text)`, `setTheme(theme)`
- **Usage**: `const loader = CatLoader('#my-container', { size: 120, theme: 'auto' })`

## Telemetry, Analytics & Error Handling

- **Lifecycle Events**: Emit `cat-loader-start`, `cat-loader-stop`, `cat-loader-theme-changed`, `cat-loader-timeout`, and `cat-loader-error`. Payloads include instance ID, timestamp, duration, theme, and size for observability.
- **Instrumentation API**: Support `onEvent(eventName, payload)` option and convenience helpers (`loader.on/off`) so framework wrappers and host apps can subscribe/unsubscribe easily.
- **Performance Marks**: Integrate with `performance.mark/measure` to track dwell time; document how to forward metrics to RUM platforms (Segment, GA4, Datadog RUM).
- **Analytics Guidance**: Provide examples for logging events, redacting PII, and correlating loader duration with backend request IDs.
- **Error Handling**:
  - Missing container selectors generate descriptive errors (or warnings when `silent: true`).
  - Detect duplicate mounts to prevent DOM stacking.
  - Asset load failures fall back to static icon/text and emit `cat-loader-error`.
  - Validate incoming config (size, theme, tokens) and fall back to defaults when invalid.
  - Wrap lifecycle methods in try/catch to avoid cascading failures and always attempt cleanup.
  - Emit events for all errors/timeouts for monitoring dashboards.

## Animation Details

1. **Paw rotation**: CSS keyframes rotate around custom transform origin, eased to simulate scratching (0-40deg oscillation). Add slight scale squish on contact.
2. **Cat body micro-motion**: Subtle up/down bob (2-3px) synced with paw movement; optional tail sway.
3. **Halo pulse**: Box-shadow blur pulsates via keyframes with alpha shifting between 0.4-0.7.
4. Use `prefers-reduced-motion` media query to reduce animations (slow paw, remove bobbing/pulse).

## Asset Strategy

- Prefer inline SVG for precise control; fallback to layered divs if SVG not desired.
- Design cartoon-style cat with rounded, geometric shapes:
  - Large circular head with triangular ears
  - Rounded rectangular torso
  - Simple curved tail
  - Rounded paw shape for scratching animation
- Define CSS variables for colors to allow theming:
  - Light mode: `--cat-fur`, `--cat-shadow`, `--halo-light`
  - Dark mode: `--cat-fur-dark`, `--cat-shadow-dark`, `--halo-dark`
  - Theme-aware variables that switch based on `.cat-loader--light` or `.cat-loader--dark` class

## Dark/Light Mode Support

- **Automatic Detection**: By default, component detects user's preferred color scheme via `window.matchMedia('(prefers-color-scheme: dark)')`.
- **Manual Override**: Users can explicitly set `theme: 'light'` or `theme: 'dark'` in configuration to override system preference.
- **Theme Switching**: Component listens to `prefers-color-scheme` changes and updates theme dynamically if `theme: 'auto'`.
- **CSS Implementation**:
  - Use CSS custom properties (variables) for all colors
  - Apply theme class (`cat-loader--light` or `cat-loader--dark`) to wrapper element
  - Define color values in `:root` and override in theme-specific selectors
  - Ensure sufficient contrast ratios for both themes (WCAG AA minimum)
- **Color Palette**:
  - Light mode: Warm, vibrant colors (e.g., orange/tabby fur, golden halo)
  - Dark mode: Adjusted colors with higher contrast (e.g., lighter fur tones, brighter halo)
- **API Method**: Expose `setTheme(theme: 'auto' | 'light' | 'dark')` method for programmatic theme changes.

## Accessibility

- Loader is purely decorative but should announce loading via ARIA: wrapper gets `role="status"` and visually hidden text describing loading state.
- Provide `pauseAnimations()` method to comply with user controls if embedded in long-running contexts.
- Ensure color contrast meets WCAG AA standards in both light and dark themes.

## Print & Static Fallbacks

- **Print Styles**: Ship `@media print` rules that hide the animated loader and optionally replace it with short text (`Loading complete`) to avoid clutter on paper/PDF.
- **Static Assets**: Provide SVG/PNG fallback assets and instructions for swapping them in when JS/CSS animations are unavailable (e.g., CSP-restricted emails).
- **Additional Media Queries**: Honor `prefers-contrast`, `prefers-reduced-transparency`, and similar hints to simplify visual noise (reduce halo blur, boost contrast).
- **Host Guidance**: Document how to temporarily stop or remove the loader before invoking `window.print()` and how to toggle fallback assets in frameworks.

## Implementation Steps

1. **Project Setup**: Initialize npm project, configure ESLint, Prettier, and editor configs. Set up Rollup build pipeline with PostCSS.
2. **Source Structure**: Add `src/` directory with core implementation files:
   - `cat-loader-core.js`: Shared core logic (theme detection, DOM creation, animations)
   - `cat-loader-factory.js`: Factory function implementation
   - `cat-loader-element.js`: Web component (custom element) implementation
   - `cat-loader.css`: Styles and animations
   - Create `src/__tests__/` for unit tests
3. **Design Tokens**: Author tokens JSON/CSS, wire CSS custom properties, and expose helper for runtime overrides.
4. **Cartoon Design**: Create or source cartoon-style cat SVG with rounded, playful shapes (large head, triangular ears, simple geometric body).
5. **Core Implementation**: Build shared core class/module that handles:
   - DOM structure creation
   - Theme detection and application
   - Animation control
   - Configuration management
6. **Factory Function**: Implement `CatLoader(container, options)` that:
   - Accepts container element or selector
   - Creates core instance
   - Returns API object with methods
7. **Web Component**: Implement `<cat-loader>` custom element that:
   - Extends `HTMLElement`
   - Observes attributes for configuration
   - Maps attributes to core configuration
   - Exposes properties and methods
   - Fires custom events for lifecycle
   - Registers with `customElements.define('cat-loader', CatLoaderElement)`
8. **Styling**: Define base layout, sizing using CSS variables; ensure responsive scaling with `em`/`%` for internal elements. Include print styles and static fallback classes.
9. **Theme System**: Implement CSS custom properties for light/dark themes. Add theme detection logic using `matchMedia` API. Apply theme class to wrapper element.
10. **Animations**: Author keyframes for paw rotation (`@keyframes paw-scratch`), body bob, halo pulse. Use CSS custom properties for duration.
11. **API surface**: Both APIs support `start()`, `stop()`, `destroy()`, `setLabel(text)`, and `setTheme(theme)` methods; maintain internal state.
12. **Reduced motion handling**: Detect `prefers-reduced-motion` and adjust animation classes or durations accordingly.
13. **Theme change listener**: Set up listener for `prefers-color-scheme` changes when theme is set to `'auto'`.
14. **Telemetry & Errors**: Wire `cat-loader-*` events, dwell-time measurement, analytics callbacks, and error handling paths (missing container, asset failures).
15. **Testing**: Write unit tests for:

- Core functionality
- Factory function API
- Web component API (attributes, properties, methods)
- Theme detection/switching
- Edge cases
- Set up Vitest/Jest configuration

16. **Quality Checks**: Configure Husky pre-commit hooks, lint-staged, bundle size limits, and static analysis tooling (jscpd, depcheck, unused-export lint rules, ESLint complexity budgets, plato/escomplex reports).
17. **Packaging**: Configure Rollup to export ES module and UMD builds with minification and source maps. Ensure both APIs are available in all builds.
18. **CI/CD**: Set up GitHub Actions workflow for automated testing, linting, and publishing.
19. **Docs/demo**: Provide usage examples for both APIs in README plus demo HTML with:

- Web component examples
- Factory function examples
- Theme switcher
- Include JSDoc comments for all public APIs

## Packaging & Distribution

- **Module format**: Ship as ES module (`dist/cat-loader.esm.js`) and dual-build UMD (`dist/cat-loader.umd.js`) for script-tag consumers. Source located under `src/`.
- **Bundler**: Use Rollup (preferred for libraries) with plugins for CSS extraction (`rollup-plugin-postcss`) and SVG inlining. Output type definitions via `tsup` or `rollup-plugin-dts` if TypeScript is introduced later.
- **Entry point**: `package.json` should expose `"main"` (UMD), `"module"` (ESM), and `"exports"` map with `"types"` and `"default"` entries. Include `"style": "dist/cat-loader.css"` for automatic CSS resolution.
- **Installation**: Publish to npm under `@cat-loader/core`. Provide `npm install @cat-loader/core` instructions along with CDN usage via `unpkg`/`jsdelivr`.
- **Dual API Support**: Both factory function and web component are available in all builds:
  - **ES Module**: `import CatLoader, { CatLoaderElement } from '@cat-loader/core'`
  - **UMD/Global**: `window.CatLoader` (factory) and `window.CatLoaderElement` (web component class)
  - **Web Component**: Automatically registers when imported, or manually via `customElements.define('cat-loader', CatLoaderElement)`
- **Usage Patterns**:
  - **Factory Function**: `const loader = CatLoader('#container', { size: 120 })`
  - **Web Component**: `<cat-loader size="120" theme="auto"></cat-loader>` (declarative HTML)
  - Both APIs share the same core implementation and configuration options
- **Tree Shaking**: Ensure tree-shaking by keeping side-effect-free modules. Mark `"sideEffects": ["dist/cat-loader.css"]` in `package.json`. Web component registration is opt-in or automatic based on build configuration.
- **Versioning**: Follow semantic versioning; initial release `0.1.0`. Automate release pipeline via GitHub Actions (test, lint, build, publish).
- **Distribution assets**: Bundle minified CSS (`dist/cat-loader.min.css`) and include source map. Provide README usage examples covering:
  - ES module import (factory and web component)
  - Script-tag global (`window.CatLoader` and `<cat-loader>`)
  - CommonJS (`require('@cat-loader/core')` via UMD build)
  - Framework integration examples (React, Vue, etc.)

## Development Tooling & Quality Assurance

### Linting & Code Quality

- **ESLint**: Configure with `eslint-config-standard` or `@eslint/js` recommended rules for ES2020+ modules. Add plugin for browser globals (`eslint-plugin-compat`) and enforce strict mode. Custom rules: disallow `console.log` in production builds, require JSDoc for public APIs.
- **Prettier**: Format code with `.prettierrc` (120 char line length, single quotes, 2-space indent, trailing commas). Integrate with ESLint via `eslint-config-prettier` to avoid conflicts.
- **Type Checking**: Use JSDoc type annotations with `@ts-check` comments for gradual typing, or migrate to TypeScript (`tsconfig.json` with `strict: true`). Generate `.d.ts` files for consumers.
- **EditorConfig**: Enforce consistent editor settings (indent style, charset, line endings) via `.editorconfig`.

### Build & Compilation

- **Bundler**: Rollup with plugins:
  - `@rollup/plugin-node-resolve` for node_modules resolution
  - `@rollup/plugin-commonjs` for CJS interop
  - `rollup-plugin-postcss` for CSS processing and extraction
  - `rollup-plugin-terser` for minification (or `@rollup/plugin-terser`)
  - `rollup-plugin-copy` for static assets
- **CSS Processing**: PostCSS with `autoprefixer` and `cssnano` for minification. Generate source maps for CSS.
- **Source Maps**: Generate `.map` files for both JS and CSS in development; include in production builds for debugging.
- **Tree Shaking**: Ensure ESM exports are tree-shakeable; mark side effects in `package.json` (`"sideEffects": ["dist/cat-loader.css"]`).

### Testing Framework

- **Test Runner**: Vitest (fast, Vite-native) or Jest. Configure for ES modules with `type: "module"` in `package.json`.
- **Test Structure**:
  - Unit tests: `src/__tests__/` or co-located `*.test.js` files
  - Integration tests: `tests/integration/` for DOM manipulation scenarios
  - Snapshot tests: For generated HTML/SVG markup
- **Assertion Library**: Vitest built-in assertions or `@testing-library/dom` for DOM queries.
- **Mocking**: Mock `window.matchMedia` for `prefers-reduced-motion` tests. Use `jsdom` or `happy-dom` for DOM environment.
- **Coverage**: Configure coverage thresholds (e.g., 80% statements, 70% branches) via `vitest.config.js` or `jest.config.js`. Generate HTML reports with `c8` or `nyc`.

### Code Quality Tools

- **Husky**: Git hooks for pre-commit and pre-push:
  - Pre-commit: Run lint-staged (ESLint + Prettier on staged files)
  - Pre-push: Run full test suite
- **lint-staged**: Run linters/formatters only on staged files for faster feedback.
- **Commitlint**: Enforce conventional commits (`feat:`, `fix:`, `chore:`, etc.) for automated changelog generation.
- **Bundle Size**: Use `bundlesize` or `size-limit` to enforce max bundle size (fail CI if exceeded).
- **Dependency Audit**: Run `npm audit` in CI; use `npm-check-updates` for dependency updates.
- **Duplicate Code Detection**: Integrate **jscpd** in CI to detect copy/paste blocks across JS/CSS/SVG assets. Fail builds when duplication exceeds threshold (e.g., >5%).
- **Dead/Obsolete Code Detection**:
  - Use **depcheck** to identify unused dependencies and scripts.
  - Use **ts-prune** (or `ts-unused-exports` if converted to TS) or `babel-unused-export` to detect unused exports in JS modules.
  - Enable **eslint-plugin-import/no-unused-modules** to flag unused exports and imports during linting.
  - Optional: Integrate **SonarJS**/SonarQube scan for deeper code smells and maintainability tracking.
  - Schedule periodic review of generated reports; document remediation steps in CHANGELOG or QA log.
- **Complexity Management**:
  - Enforce ESLint complexity-focused rules (`complexity`, `max-depth`, `max-statements`, `max-lines`, `max-lines-per-function`).
  - Use **plato** or **escomplex** CLI reports in CI to visualize per-file/function cyclomatic complexity and maintainability index.
  - Establish thresholds (e.g., cyclomatic complexity <= 10, maintainability index >= 70) and treat violations as CI failures.
  - Track trends over time via CI artifacts to prevent regressions.

### CI/CD Pipeline

- **GitHub Actions** (or similar):

1. Lint: Run ESLint and Prettier checks
2. Type check: Validate JSDoc/TypeScript types
3. Test: Run unit and integration tests with coverage
4. Visual regression: Execute Playwright-based screenshot tests for key loader states (light/dark, different sizes); fail on diffs over threshold
5. Build: Compile production bundles
6. Bundle size: Verify bundle size limits
7. Static analysis: Run jscpd, depcheck, unused-export checks, and complexity reports (plato/escomplex + ESLint rules); fail if thresholds exceeded
8. Publish: Automated npm publish on version tags (via `semantic-release` or manual)

- **Matrix Testing**: Test across Node.js versions (18.x, 20.x LTS) and browsers (Chrome, Firefox, Safari via Playwright if E2E needed).

### Development Workflow

- **Scripts in `package.json`**:
  - `dev`: Watch mode with hot reload (via Vite dev server for demo)
  - `build`: Production build with minification
  - `test`: Run test suite
  - `test:watch`: Watch mode for tests
  - `test:coverage`: Generate coverage report
  - `lint`: Run ESLint
  - `lint:fix`: Auto-fix ESLint issues
  - `format`: Run Prettier
  - `format:check`: Verify formatting without changes
  - `type-check`: Validate types (if TypeScript/JSDoc)
  - `prepublishOnly`: Run full quality checks before publish

## Testing & Validation

- **Unit Tests**:
  - Test core functionality (theme detection, DOM creation, animations)
  - Test factory function API (instantiation, methods, configuration)
  - Test web component API (attributes, properties, methods, lifecycle)
  - Test configuration options, DOM node creation/removal, and reduced motion detection
- **Integration Tests**:
  - Verify loader mounts in various container scenarios
  - Test multiple instances (both factory and web component) don't conflict
  - Verify CSS animations apply correctly for both APIs
  - Test attribute changes on web component update the loader
- **Visual Regression**: Automated Playwright screenshot tests for key states (themes, sizes, paused motion) plus manual verification across Chrome, Firefox, Safari for animation feel.
- **Accessibility Testing**: Automated a11y audit with `axe-core` or `@testing-library/jest-dom` matchers. Verify `role="status"` and ARIA announcements for both APIs.
- **Performance Testing**: Lighthouse CI for bundle size (<15KB gzipped), animation performance (60fps), and no layout shifts.
- **Browser Compatibility**: Test in modern browsers (last 2 versions) and verify graceful degradation for older browsers if needed. Ensure custom elements work in browsers that support them (with polyfill option for older browsers).

## Release Quality Checklist

- ✅ Lint, type-check, and format scripts succeed with zero warnings.
- ✅ Unit, integration, and Playwright visual regression suites pass with required coverage thresholds.
- ✅ Accessibility audit (axe + assistive tech spot checks) signed off.
- ✅ Bundle size, duplication %, unused-code, and complexity budgets under limits; reports archived.
- ✅ Docs updated (README, Storybook/demo, change log) with any new APIs or tokens.
- ✅ Version bumped per SemVer and release notes prepared.
- ✅ npm package contents verified (`npm pack`) before publishing.

## Future Enhancements (see `docs/cat-loader-enhancements.md`)

The companion document lists 20 roadmap-ready ideas. Use it as a backlog for phased delivery.

| #   | Enhancement             | Summary                                                            | Category       |
| --- | ----------------------- | ------------------------------------------------------------------ | -------------- |
| 1   | Design Tokens System    | W3C tokens spec, multi-format exports, validation, versioning      | Architecture   |
| 2   | Shadow DOM Option       | Configurable Shadow DOM encapsulation with guidance + trade-offs   | Architecture   |
| 3   | Framework Wrappers      | Official React/Vue/Angular packages with hooks/components          | Dev Experience |
| 4   | Storybook + Chromatic   | Living docs with extensive stories and visual regression gating    | Quality        |
| 5   | Slot/Projection System  | Named slots for icon/label overrides, slotchange handling          | Extensibility  |
| 6   | Loading Time Guidelines | UX thresholds, `updateLoadingStatus` API, auto label behavior      | UX             |
| 7   | Advanced ARIA           | Detailed live-region strategy, aria-busy, assistive-tech testing   | Accessibility  |
| 8   | Container Wrapping      | `containerMode` overlay/inline support, backdrop UX, cancel events | Flexibility    |
| 9   | i18n/RTL Support        | Locale packs, RTL mirroring, locale registration API               | Globalization  |
| 10  | Event System            | Formal event names, `.on/.off` helpers, theme-change notifications | Dev Experience |
| 11  | Performance Metrics     | Optional telemetry (`enableMetrics`, `getMetrics`) for fps/memory  | Observability  |
| 12  | Testing Strategy        | Detailed unit/integration/E2E/visual/a11y/load plan + targets      | Quality        |
| 13  | Responsive Sizing       | Clamp/breakpoint sizing, `scaleMode`, normalized animations        | Flexibility    |
| 14  | Contrast Validation     | Runtime/CI contrast checks, WCAG enforcement tooling               | Accessibility  |
| 15  | Animation Plugin Arch   | Register custom animation definitions + built-in variants          | Extensibility  |
| 16  | Deployment Checklist    | `DEPLOYMENT.md`, SemVer/deprecation policy, browser/Node support   | Operations     |
| 17  | API Documentation       | `docs/API.md`, schema, live examples, Storybook docs tab           | Dev Experience |
| 18  | Accessibility Report    | `docs/ACCESSIBILITY_REPORT.md`, per-criterion evidence             | Compliance     |
| 19  | Monorepo Structure      | Workspaces for core + wrappers, selective CI/publish               | Architecture   |
| 20  | Security & Compliance   | CSP guidance, sanitize inputs, SBOMs, dependency monitoring        | Security       |

Phasing suggestions (foundation → enterprise) and implementation notes live in `docs/cat-loader-enhancements.md`.

## Architecture Decision: Dual API Support

The component will support both usage patterns to maximize flexibility:

- **Web Component**: Best for declarative HTML, framework-agnostic usage, and simple integration
- **Factory Function**: Best for programmatic control, dynamic instantiation, and framework integration

Both APIs share the same core implementation, ensuring consistent behavior and feature parity.

### Shared Core Architecture

- **Core Module** (`cat-loader-core.js`): Contains all business logic:
  - DOM structure creation and management
  - Theme detection and switching
  - Animation control
  - Configuration parsing and validation
  - Event handling
- **Factory Function** (`cat-loader-factory.js`): Thin wrapper around core that:
  - Accepts container and options
  - Creates core instance
  - Returns API object with methods
- **Web Component** (`cat-loader-element.js`): Custom element that:
  - Extends `HTMLElement`
  - Uses core module internally
  - Maps HTML attributes to core configuration
  - Exposes properties and methods
  - Handles attribute changes via `observedAttributes` and `attributeChangedCallback`
- **Benefits**: Single source of truth, easier maintenance, consistent behavior across both APIs

---

**Author:** Vadim Nareyko <vadim@nareyko.com>
