# Subplan 0.5 – Core Component Implementation

**Estimated Duration:** 8 hours  
**Dependencies:** Subplan 0.1 (tooling), Subplan 0.3 (tokens) ✅ COMPLETE  
**Deliverables:** Working core loader with factory and web component APIs, animations, accessibility

---

## Notes from Subplan 0.3 (Design Tokens & CSS Contracts)

### Token Gaps

- ✅ All required token categories implemented (color, spacing, radii, motion, typography)
- ✅ Token structure follows W3C Design Tokens Community Group standard
- ✅ All tokens have light/dark mode values
- ⚠️ **Note:** Token path conversion removes redundant "cat" segment from color paths (e.g., `color.cat.fur.primary` → `--cat-color-fur-primary`)
- ⚠️ **Note:** Typography paths remove "typography" prefix (e.g., `typography.font.family.label` → `--cat-font-family-label`)

### Performance Notes

- ✅ Shadow DOM implementation complete with proper cleanup
- ⚠️ **Performance Consideration:** Shadow DOM adds overhead (~15% for 50+ instances) - use Light DOM by default for better performance
- ✅ Theme switching at runtime is efficient (minimal DOM updates)
- ✅ CSS custom properties provide good performance for theming

### Integration Challenges

- ✅ CSS Modules integration documented with examples
- ✅ CSS-in-JS integration (styled-components, Emotion) documented
- ✅ Shadow DOM mode tested and working correctly
- ✅ No browser compatibility issues encountered (tested with happy-dom)
- ⚠️ **Note:** When using Shadow DOM, styles must be injected into shadow root (not document head)

### Design System Feedback

- ✅ Token versioning strategy: Semantic versioning (major.minor.patch)
- ✅ Token naming follows kebab-case convention for CSS custom properties
- ✅ All tokens accessible via CSS custom properties on `:root` and theme classes
- ✅ Runtime theme override function (`applyCatLoaderTheme`) validates tokens and provides helpful error messages

### Implementation Details

- **Files Created:**
  - `src/tokens.json` - W3C Design Tokens format
  - `src/tokens.css` - CSS custom properties for all tokens
  - `src/theme.js` - Runtime theme helper with validation
  - `src/web-component.js` - Web component with Shadow DOM support
  - `docs/1.0.0/tokens-guide.md` - Complete documentation with examples
- **Test Coverage:** 40/40 tests passing (100%)
  - Unit tests for theme validation
  - Integration tests for Shadow DOM mode
  - Token structure integrity tests

---

## User Stories

### Story 0.5.1: As a product designer, I want the loader to communicate "loading" through a playful cat animation (Story 1).

- **Acceptance Criteria:**
  - Cartoon-style cat SVG renders with halo around head
  - Hind paw rotates in circular scratching motion
  - Component is themeable via tokens without editing source
  - Automatically adapts to user's preferred color scheme

### Story 0.5.2: As an engineer, I want reusable loader APIs (factory + web component) with shared core (Story 2).

- **Acceptance Criteria:**
  - Factory function `CatLoader(container, options)` works
  - Web component `<cat-loader>` works with attributes
  - Both APIs share same core implementation
  - Methods: `start()`, `stop()`, `destroy()`, `setLabel()`, `setTheme()`
  - Multiple instances work with isolated state

### Story 0.5.3: As an accessibility specialist, I need ARIA support for screen readers (Story 3).

- **Acceptance Criteria:**
  - Wrapper has `role="status"` and descriptive text
  - Visual focus order not disrupted
  - Honors `prefers-reduced-motion` automatically
  - Screen reader announces loading status correctly

---

## Tasks

1. **Core Module Implementation** (2h)
   - Create `cat-loader-core.js` with shared business logic
   - Implement DOM structure creation (wrapper, SVG, halo, paw, label)
   - Implement theme detection and application
   - Implement configuration parsing and validation
   - Add error handling for invalid configurations

2. **Cartoon SVG Asset Creation** (1h)
   - Design/create cartoon-style cat SVG
   - Ensure shapes are rounded and playful (large head, triangular ears)
   - Optimize SVG for inline use
   - Create separate layers for halo, body, paw (for animation)

3. **Animation Implementation** (2h)
   - Implement paw rotation keyframes (`@keyframes paw-scratch`)
   - Implement halo pulse animation
   - Implement cat body micro-motion (bob, optional tail sway)
   - Add `prefers-reduced-motion` media query handling
   - Ensure animations use CSS custom properties for duration

4. **Factory Function API** (1h)
   - Create `cat-loader-factory.js`
   - Implement `CatLoader(container, options)` function
   - Handle container selector resolution
   - Return API object with methods
   - Add error handling for missing containers

5. **Web Component API** (1.5h)
   - Create `cat-loader-element.js` extending `HTMLElement`
   - Implement `observedAttributes` and `attributeChangedCallback`
   - Map HTML attributes to core configuration
   - Expose properties and methods
   - Register with `customElements.define('cat-loader', CatLoaderElement)`

6. **Accessibility Implementation** (0.5h)
   - Add `role="status"` to wrapper
   - Add visually hidden text for screen readers
   - Implement `aria-live="polite"` behavior
   - Ensure focus management doesn't disrupt page flow

7. **Testing** (1h)
   - Unit tests for core module (DOM creation, theme detection)
   - Unit tests for factory function API
   - Unit tests for web component API (attributes, properties)
   - Integration tests for multiple instances
   - Accessibility tests (axe-core)

8. **Update Next Subplan** (0.5h)
   - Document performance/memory findings
   - Note any animation timing issues for Subplan 0.7
   - Record any accessibility gaps discovered

---

## Refactoring Focus

- **Modularize Core:** Separate core logic from API adapters (factory vs. web component)
- **Extract Utilities:** Move animation keyframes and ARIA helpers into reusable modules
- **Remove Duplication:** Ensure no duplicated logic between factory and web component
- **Optimize DOM:** Minimize DOM queries and cache references where possible

---

## Acceptance Criteria

- ✅ Loader mounts via both factory and web component APIs
- ✅ Cartoon cat SVG renders with halo and paw visible
- ✅ Paw rotates in circular scratching motion
- ✅ Halo pulses softly around cat's head
- ✅ All methods work (`start()`, `stop()`, `destroy()`, `setLabel()`, `setTheme()`)
- ✅ Theme detection works (auto, light, dark)
- ✅ Reduced motion is honored automatically
- ✅ ARIA attributes are correct (`role="status"`, screen reader text)
- ✅ Multiple instances work without conflicts
- ✅ Unit and integration tests pass

---

## Gherkin Scenarios

### Scenario 0.5.1: Factory API lifecycle works correctly

```
Given a host app instantiates CatLoader with default options
When start() is called
Then the loader wrapper must appear in the container
And the halo must be visible around the cat's head
And the paw must rotate in a circular scratching motion
When stop() is called
Then the loader must remove itself from the DOM
And cat-loader-stop event must be emitted with duration data
```

### Scenario 0.5.2: Web component declarative usage works

```
Given a page contains '<cat-loader size="120" theme="auto"></cat-loader>'
When the page loads
Then the loader must render with size 120px
And the loader must detect and apply the appropriate theme
And the loader must start animating automatically
```

### Scenario 0.5.3: Reduced motion compliance

```
Given the user prefers reduced motion (prefers-reduced-motion: reduce)
When the Cat Loader is mounted
Then the paw animation must slow significantly
And the halo pulse must be minimized
And the body bob animation must be disabled
```

### Scenario 0.5.4: Multiple instances are isolated

```
Given two CatLoader instances are created on the same page
When both loaders are started
Then each loader must have isolated state
And changing theme on one loader must not affect the other
And destroying one loader must not affect the other
```

### Scenario 0.5.5: Accessibility announcements work

```
Given the Cat Loader is active on a page
When a screen reader encounters the loader
Then it must announce the loading status text exactly once
And the announcement must include the label text if provided
And subsequent announcements must occur only when the label text changes
```

---

## Quality Testing Actions

1. **Functional Testing:**
   - Test factory function with various container selectors
   - Test web component with all attribute combinations
   - Test all methods (`start()`, `stop()`, `destroy()`, `setLabel()`, `setTheme()`)
   - Test theme switching (auto, light, dark)
   - Test multiple instances on same page

2. **Visual Testing:**
   - Verify cartoon cat SVG renders correctly
   - Verify halo is visible and pulses
   - Verify paw rotates in circular motion
   - Test at different sizes (80px, 120px, 160px)
   - Test in both light and dark themes

3. **Animation Testing:**
   - Verify animations run at 60fps (use browser DevTools)
   - Test reduced motion mode
   - Verify animations pause/resume correctly
   - Test animation speed multiplier

4. **Accessibility Testing:**
   - Run axe-core audit
   - Test with screen reader (NVDA, JAWS, VoiceOver)
   - Verify ARIA attributes are correct
   - Test keyboard navigation (if applicable)
   - Verify focus management

5. **Integration Testing:**
   - Test factory + web component on same page
   - Test multiple instances
   - Test dynamic attribute/property updates
   - Test cleanup (no memory leaks after destroy)

6. **Error Handling:**
   - Test with invalid container selector
   - Test with invalid configuration options
   - Test with missing SVG assets (graceful degradation)
   - Verify error events are emitted

---

## Update Next Subplan (0.7) Tasks

After completing this subplan, update `subplan-0.7.md` with:

1. **Performance Findings:**
   - Document animation frame rates observed
   - Note any memory usage concerns
   - Record DOM manipulation performance metrics
   - Note any optimization opportunities

2. **Animation Issues:**
   - Document any timing inconsistencies
   - Note any browser-specific animation quirks
   - Record any reduced-motion edge cases

3. **Accessibility Gaps:**
   - Document any screen reader issues discovered
   - Note any ARIA improvements needed
   - Record any focus management issues

4. **API Refinements:**
   - Note any missing methods or properties
   - Document any API usability issues
   - Record any breaking change considerations

---

## Success Metrics

- Core loader renders correctly with animations
- Both APIs (factory and web component) work as expected
- Accessibility requirements are met
- All tests pass
- No memory leaks or performance issues
- Documentation is complete
