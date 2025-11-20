# Subplan 0.11 – Print Styles & Static Fallbacks

**Estimated Duration:** 8 hours  
**Dependencies:** Subplan 0.5 (core component), Subplan 0.3 (CSS contracts)  
**Deliverables:** Print-safe styles, static fallback assets, media query support, documentation

---

## Zero-Tolerance Rule

**This project follows a zero-tolerance policy for fails, errors, and warnings:**

- All tests must pass with zero failures
- No lint errors or warnings allowed
- No formatting issues allowed
- No build/compile errors or warnings allowed
- CI pipeline must fail on any error or warning
- All issues must be fixed before proceeding

## Testing Strategy

**As part of the testing strategy, we must:**

- Compile/build the frontend and fix all errors and warnings
- Verify build process completes successfully
- Ensure no build-time errors or warnings
- Include build verification in CI pipeline
- Document build testing in Quality Testing Actions

---

## User Stories

### Story 0.11.1: As a UX designer, I need print-safe behavior so the loader doesn't clutter printed pages (Story 8).

- **Acceptance Criteria:**
  - `@media print` rules hide animated loader
  - Optional placeholder text can be shown in print
  - Loader doesn't interfere with print layout
  - Documentation explains how to toggle loader before printing

### Story 0.11.2: As a developer, I need static fallback assets for no-JS contexts.

- **Acceptance Criteria:**
  - Static SVG/PNG fallback assets are provided
  - Instructions for swapping fallbacks are documented
  - Fallback works in CSP-restricted environments (emails)
  - Demo showcases fallback mode

### Story 0.11.3: As an accessibility advocate, I need additional media query support.

- **Acceptance Criteria:**
  - `prefers-contrast` is honored (increase contrast)
  - `prefers-reduced-transparency` is honored (reduce halo blur)
  - Visual noise is minimized when requested
  - Documentation explains media query behavior

---

## Tasks

1. **Print Styles Implementation** (2h)
   - Create `@media print` rules in CSS
   - Hide animated loader (`display: none !important`)
   - Add optional placeholder text option
   - Test in browser print preview
   - Document print behavior

2. **Static Fallback Assets** (2h)
   - Create static SVG fallback (non-animated cat)
   - Create static PNG fallback (if needed)
   - Document fallback asset usage
   - Create demo page showcasing fallback mode
   - Test in no-JS environment

3. **Additional Media Queries** (2h)
   - Implement `prefers-contrast` support (increase contrast ratios)
   - Implement `prefers-reduced-transparency` support (reduce halo blur)
   - Test media query behavior
   - Document media query support

4. **Host App Guidance** (1h)
   - Document how to toggle loader before `window.print()`
   - Provide framework-specific examples
   - Document fallback asset integration
   - Create troubleshooting guide

5. **Testing** (0.5h)
   - Test print styles in multiple browsers
   - Test static fallback in no-JS environment
   - Test media queries with browser DevTools
   - Visual regression tests for print mode

6. **Documentation** (0.5h)
   - Update README with print/fallback information
   - Create dedicated docs section
   - Document media query behavior

7. **Update Demo Page** (0.5h)
   - Add demo examples for print styles (show print preview behavior)
   - Add demo examples for static fallback assets
   - Add demo examples for media query support (prefers-contrast, prefers-reduced-transparency)
   - Add interactive controls to test print/fallback modes

8. **Update Next Subplan** (0.5h)
   - Document any print rendering issues
   - Note any fallback asset improvements needed
   - Record any media query compatibility concerns

---

## Refactoring Focus

- **CSS Organization:** Separate print styles into dedicated section
- **Asset Management:** Organize fallback assets in dedicated directory
- **Media Query Consolidation:** Group all media queries together
- **Code Reuse:** Extract common fallback logic

---

## Acceptance Criteria

- ✅ Print styles hide loader correctly in all browsers (@media print in tokens.css and createAnimationCSS)
- ✅ Static fallback assets are available and documented (assets/fallback.svg created)
- ✅ `prefers-contrast` increases contrast when requested (@media prefers-contrast in tokens.css)
- ✅ `prefers-reduced-transparency` reduces halo blur when requested (@media prefers-reduced-transparency in tokens.css)
- ⚠️ Documentation includes print/fallback guidance (README update pending)
- ⚠️ Demo showcases fallback mode (demo.html update pending)
- ⚠️ Tests verify print and fallback behavior (tests pending)

---

## Gherkin Scenarios

### Scenario 0.11.1: Print styles hide loader

```
Given a page contains an active Cat Loader
When the user triggers print preview (Ctrl+P or window.print())
Then the animated loader must be hidden
And the print layout must not be disrupted
And optional placeholder text may be shown if configured
```

### Scenario 0.11.2: Static fallback displays in no-JS context

```
Given JavaScript is disabled or blocked
When the page loads
Then the static fallback asset must be displayed
And the fallback must indicate loading state
And the fallback must be accessible
```

### Scenario 0.11.3: Prefers-contrast increases contrast

```
Given the user prefers high contrast (prefers-contrast: more)
When the loader renders
Then the contrast ratios must be increased
And the loader must remain readable
And WCAG AA standards must be met or exceeded
```

### Scenario 0.11.4: Prefers-reduced-transparency reduces blur

```
Given the user prefers reduced transparency (prefers-reduced-transparency: reduce)
When the loader renders
Then the halo blur must be reduced
And the visual noise must be minimized
And the loader must remain visible
```

---

## Quality Testing Actions

1. **Build/Compile Testing:**
   - Compile/build the frontend and fix all errors and warnings
   - Verify build process completes successfully
   - Ensure no build-time errors or warnings
   - Test build output is correct and usable
   - Verify all build artifacts are generated correctly

2. **Print Testing:**
   - Test print preview in Chrome, Firefox, Safari
   - Verify loader is hidden in print
   - Test with different page layouts
   - Verify print layout isn't disrupted
   - Test optional placeholder text

3. **Fallback Testing:**
   - Disable JavaScript and test fallback
   - Test in CSP-restricted environment (email)
   - Verify fallback assets load correctly
   - Test fallback in different browsers
   - Verify fallback is accessible

4. **Media Query Testing:**
   - Test `prefers-contrast` with browser DevTools
   - Test `prefers-reduced-transparency` with browser DevTools
   - Verify contrast ratios meet WCAG standards
   - Test visual appearance with different preferences
   - Verify media queries work across browsers

5. **Documentation Review:**
   - Verify print guidance is clear
   - Check that fallback instructions work
   - Ensure media query behavior is explained
   - Validate examples are accurate

6. **Visual Testing:**
   - Manually test print preview
   - Verify fallback looks correct
   - Test media query visual changes
   - Ensure accessibility is maintained

---

## Update Next Subplan (0.13) Tasks

After completing this subplan, update `subplan-0.13.md` with:

1. **Print Issues:**
   - Document any browser-specific print problems
   - Note any layout issues discovered
   - Record any placeholder text improvements needed

2. **Fallback Gaps:**
   - Document any missing fallback scenarios
   - Note any asset optimization opportunities
   - Record any CSP compatibility issues

3. **Media Query Feedback:**
   - Document any browser compatibility concerns
   - Note any visual improvements needed
   - Record any additional media queries to support

---

## Success Metrics

- Print styles work correctly in all browsers
- Static fallback displays in no-JS contexts
- Media queries are honored correctly
- Documentation is complete and accurate
- All tests pass
