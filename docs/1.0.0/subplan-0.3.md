# Subplan 0.3 – Design Tokens & CSS Custom Property Contracts

**Estimated Duration:** 8 hours  
**Dependencies:** Subplan 0.1 (tooling must be in place)  
**Deliverables:** Token system, CSS contracts, validation tooling, documentation

---

## User Stories

### Story 0.3.1: As a design systems lead, I need W3C-style tokens + CSS contracts to enable theming across products (Story 5).

- **Acceptance Criteria:**
  - `tokens.json` follows W3C Design Tokens Community Group standard
  - `tokens.css` exports all tokens as CSS custom properties
  - Runtime helper `applyCatLoaderTheme(tokens)` validates and applies overrides
  - Token versioning strategy documented
  - All tokens have light/dark mode values

### Story 0.3.2: As a documentation writer, I need clear override/Shadow DOM guidance so host apps can integrate safely (Story 6).

- **Acceptance Criteria:**
  - CSS override contract documented with examples
  - Shadow DOM option (`useShadowDom`) implemented and tested
  - CSS Modules and CSS-in-JS integration examples provided
  - Both light DOM and Shadow DOM modes have test coverage

---

## Tasks

1. **Design Token Structure** (1.5h)
   - Create `tokens.json` with color, spacing, radii, motion, typography tokens
   - Define primitive tokens (base values)
   - Define semantic tokens (light/dark mode mappings)
   - Define component tokens (loader-specific values)
   - Follow W3C naming conventions

2. **CSS Custom Properties Generation** (2h)
   - Create `tokens.css` that maps tokens to CSS variables
   - Generate `:root` declarations for default theme
   - Generate theme-specific overrides (`.cat-loader--light`, `.cat-loader--dark`)
   - Ensure all tokens are accessible via CSS custom properties

3. **Runtime Theme Helper** (2h)
   - Implement `applyCatLoaderTheme(tokens)` function
   - Add token validation (type checking, value ranges)
   - Support partial token overrides
   - Handle theme switching at runtime
   - Add error handling for invalid tokens

4. **Shadow DOM Implementation** (1.5h)
   - Add `useShadowDom` configuration option to web component
   - Implement Shadow DOM mode in `CatLoaderElement`
   - Ensure styles are encapsulated in Shadow DOM
   - Document slot behavior (`<slot name="label">`, future `<slot name="icon">`)
   - Add performance notes (trade-offs for 50+ instances)

5. **Documentation & Examples** (0.5h)
   - Document token structure and naming conventions
   - Create CSS override examples (CSS Modules, styled-components)
   - Document Shadow DOM usage and when to use it
   - Add integration examples for common frameworks

6. **Testing** (0.5h)
   - Unit tests for `applyCatLoaderTheme()` validation
   - Unit tests for token structure integrity
   - Integration tests for Shadow DOM mode
   - Visual tests for theme switching

7. **Update Next Subplan** (0.5h)
   - Document any token gaps or CSS conflicts discovered
   - Note performance implications of Shadow DOM for Subplan 0.5
   - Record any design system integration challenges

---

## Refactoring Focus

- **Extract Constants:** Move hardcoded color/spacing values into token-driven modules
- **CSS Simplification:** Refactor CSS to consume custom properties exclusively (no hardcoded values)
- **Token Validation:** Centralize validation logic to avoid duplication
- **Theme Switching:** Optimize theme change performance (minimize DOM updates)

---

## Acceptance Criteria

- ✅ `tokens.json` exists with all required token categories (color, spacing, radii, motion, typography)
- ✅ `tokens.css` exports all tokens as CSS custom properties with light/dark variants
- ✅ `applyCatLoaderTheme(tokens)` function validates and applies token overrides
- ✅ Token validation fails gracefully with helpful error messages
- ✅ Shadow DOM mode works correctly with style encapsulation
- ✅ Documentation includes examples for CSS Modules, styled-components, and Shadow DOM
- ✅ Unit tests cover token validation and theme application
- ✅ Integration tests verify Shadow DOM isolation

---

## Gherkin Scenarios

### Scenario 0.3.1: Runtime theme overrides apply correctly

```
Given a host app calls applyCatLoaderTheme with custom color tokens
When the loader renders
Then the CSS custom properties must reflect the supplied token values
And the visual appearance must update without reloading the component
And invalid token values must be rejected with descriptive error messages
```

### Scenario 0.3.2: Shadow DOM provides style isolation

```
Given the web component is configured with useShadowDom="true"
When the component is mounted
Then the loader styles must be encapsulated within the shadow root
And host app styles must not affect the loader
And loader styles must not leak to the host document
```

### Scenario 0.3.3: CSS Modules integration works

```
Given a host app uses CSS Modules
When the loader CSS is imported via @import '@cat-loader/core/dist/cat-loader.css'
Then the custom properties must be available for override
And the loader must render correctly without style conflicts
```

### Scenario 0.3.4: Token validation prevents invalid values

```
Given applyCatLoaderTheme is called with invalid token structure
When validation runs
Then the function must throw a descriptive error
And the error must indicate which tokens are invalid
And the loader must not apply the invalid tokens
```

---

## Quality Testing Actions

1. **Token Validation:**
   - Test `applyCatLoaderTheme()` with valid token objects
   - Test with invalid token structures (missing keys, wrong types)
   - Test with partial token overrides (only colors, only spacing)
   - Verify error messages are helpful and actionable

2. **CSS Custom Properties:**
   - Inspect DOM to verify CSS variables are set correctly
   - Test theme switching (light → dark) and verify variables update
   - Verify all tokens are accessible via CSS custom properties
   - Test override precedence (runtime > theme class > defaults)

3. **Shadow DOM Testing:**
   - Create test page with conflicting global styles
   - Mount loader with Shadow DOM enabled
   - Verify loader styles are isolated
   - Test slot behavior (if implemented)
   - Measure performance impact with 50+ instances

4. **Documentation Review:**
   - Verify token structure is clearly documented
   - Check that integration examples work as documented
   - Ensure Shadow DOM trade-offs are explained
   - Validate that CSS override contract is complete

5. **Visual Testing:**
   - Manually test theme switching in browser
   - Verify light/dark mode colors meet contrast requirements
   - Test token overrides visually (custom colors, spacing)

---

## Update Next Subplan (0.5) Tasks

After completing this subplan, update `subplan-0.5.md` with:

1. **Token Gaps:**
   - Document any missing tokens needed for core implementation
   - Note any token conflicts discovered during validation
   - Record any design system integration requirements

2. **Performance Notes:**
   - Document Shadow DOM performance impact (if measurable)
   - Note any CSS custom property performance considerations
   - Record theme switching performance metrics

3. **Integration Challenges:**
   - Document any CSS Modules conflicts encountered
   - Note any framework-specific integration issues
   - Record any browser compatibility concerns

4. **Design System Feedback:**
   - Note any feedback from design system team
   - Document any token naming conflicts with existing systems
   - Record any versioning strategy adjustments needed

---

## Success Metrics

- All tokens are defined and accessible via CSS custom properties
- Token validation prevents invalid configurations
- Shadow DOM mode works correctly with style isolation
- Documentation is complete with working examples
- Tests cover all token validation and theme switching scenarios
