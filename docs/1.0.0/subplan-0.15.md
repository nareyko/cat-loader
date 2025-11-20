# Subplan 0.15 – CI/CD Pipeline & Visual Regression Testing

**Estimated Duration:** 8 hours  
**Dependencies:** Subplan 0.1 (CI setup), Subplan 0.13 (testing), Subplan 0.5 (core component)  
**Deliverables:** Complete CI/CD pipeline, Playwright visual regression tests, automated quality gates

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

### Story 0.15.1: As a QA engineer, I need Playwright visual regression tests to catch animation/theming regressions (Story 9).

- **Acceptance Criteria:**
  - Playwright screenshot tests cover all key loader states (themes, sizes, reduced motion)
  - Visual diffs are detected automatically in CI
  - Baseline update process is documented
  - PRs surface diff artifacts for review

### Story 0.15.2: As a DevOps engineer, I need a complete CI/CD pipeline with quality gates.

- **Acceptance Criteria:**
  - CI runs lint, test, visual regression, build, bundle size, static analysis
  - All quality gates must pass before merge
  - Automated npm publish on version tags
  - Matrix testing across Node.js versions and browsers

### Story 0.15.3: As a developer, I need static analysis to catch code quality issues.

- **Acceptance Criteria:**
  - jscpd detects duplicate code (>5% threshold)
  - depcheck identifies unused dependencies
  - ESLint complexity rules enforce code quality
  - plato/escomplex reports track maintainability
  - All static analysis runs in CI

---

## Tasks

1. **Playwright Visual Regression Setup** (2.5h)
   - Install and configure Playwright
   - Create screenshot tests for all key states:
     - Light/dark themes
     - Different sizes (80px, 120px, 160px)
     - Reduced motion mode
     - Shadow DOM mode
   - Set up baseline images
   - Configure diff threshold
   - Document baseline update process

2. **CI/CD Pipeline Enhancement** (2h)
   - Expand GitHub Actions workflow:
     - Lint job
     - Type check job
     - Test job with coverage
     - Visual regression job (Playwright)
     - Build job
     - Bundle size job
     - Static analysis job
   - Configure job dependencies
   - Add matrix testing (Node.js 18.x, 20.x)
   - Configure artifact uploads

3. **Static Analysis Integration** (1.5h)
   - Configure jscpd for duplicate detection
   - Configure depcheck for unused dependencies
   - Enable ESLint complexity rules
   - Set up plato/escomplex reports
   - Configure CI to fail on threshold violations
   - Document static analysis process

4. **Bundle Size Enforcement** (1h)
   - Configure bundlesize or size-limit
   - Set bundle size limits (<15KB gzipped)
   - Configure CI to fail on size violations
   - Document bundle size tracking

5. **Update Demo Page** (0.5h)
   - Add demo examples for visual regression test scenarios
   - Add demo examples showcasing CI/CD quality gates
   - Ensure demo page works correctly in CI environment
   - Add demo examples for bundle size monitoring

6. **Automated Publishing** (0.5h)
   - Configure semantic-release or manual publish
   - Set up npm publish on version tags
   - Configure version bumping
   - Test publish process (dry-run)

7. **Documentation** (0.5h)
   - Document CI/CD process
   - Document visual regression workflow
   - Document static analysis thresholds
   - Create troubleshooting guide

8. **Update Next Subplan** (0.5h)
   - Document any CI/CD issues discovered
   - Note any visual regression improvements needed
   - Record any static analysis threshold adjustments

---

## Refactoring Focus

- **CI Workflow Optimization:** Minimize CI run time (parallel jobs, caching)
- **Test Organization:** Group visual regression tests logically
- **Static Analysis Configuration:** Fine-tune thresholds based on findings
- **Documentation Clarity:** Ensure CI/CD process is well-documented

---

## Acceptance Criteria

- ✅ Playwright visual regression tests cover all key states (12 tests covering themes, sizes, reduced motion, shadow DOM)
- ✅ Visual diffs are detected and block merges (CI fails on screenshot differences, artifacts uploaded)
- ✅ CI pipeline runs all quality gates (8 separate jobs: lint, type-check, test, visual-regression, build, bundle-size, static-analysis, publish)
- ✅ Static analysis enforces code quality thresholds (jscpd <5% threshold, depcheck configured, ESLint complexity rules enabled)
- ✅ Bundle size is tracked and enforced (size-limit configured, 7.21KB gzipped, well below 15KB limit)
- ✅ Automated publishing works correctly (configured to publish on v\* tags, requires NPM_TOKEN secret)
- ✅ Documentation is complete (CI_CD.md created, README.md updated with CI/CD details)

---

## Gherkin Scenarios

### Scenario 0.15.1: Visual regression catches changes

```
Given visual baselines exist for all loader variants
When a pull request changes the halo color token
Then Playwright must detect screenshot differences
And the CI status must fail
And diff artifacts must be available for review
And the PR must be blocked until baselines are updated or changes are approved
```

### Scenario 0.15.2: CI quality gates pass

```
Given a pull request is opened
When the CI pipeline runs
Then all jobs (lint, test, visual regression, build, bundle size, static analysis) must pass
And the PR must be mergeable only if all gates pass
And artifacts (coverage, screenshots, reports) must be available
```

### Scenario 0.15.3: Static analysis enforces thresholds

```
Given code is committed with >5% duplication
When CI runs jscpd
Then the build must fail
And the developer must see which files have duplication
And the PR must be blocked until duplication is reduced
```

### Scenario 0.15.4: Bundle size is enforced

```
Given a pull request increases bundle size beyond 15KB gzipped
When CI runs bundle size check
Then the build must fail
And the developer must see the size increase
And the PR must be blocked until bundle size is reduced
```

---

## Quality Testing Actions

1. **Build/Compile Testing:**
   - Compile/build the frontend and fix all errors and warnings
   - Verify build process completes successfully
   - Ensure no build-time errors or warnings
   - Test build output is correct and usable
   - Verify all build artifacts are generated correctly

2. **Visual Regression Testing:**
   - Run Playwright tests locally
   - Verify screenshots are captured correctly
   - Test diff detection with intentional changes
   - Verify baseline update process works
   - Test in CI environment

3. **CI Pipeline Testing:**
   - Test all CI jobs individually
   - Verify job dependencies work correctly
   - Test failure scenarios (introduce errors)
   - Verify artifacts are uploaded
   - Test matrix testing across Node versions

4. **Static Analysis Testing:**
   - Test jscpd with duplicate code
   - Test depcheck with unused dependencies
   - Test ESLint complexity rules
   - Verify plato/escomplex reports generate
   - Test threshold enforcement

5. **Bundle Size Testing:**
   - Test bundlesize/size-limit configuration
   - Verify size limits are enforced
   - Test with intentional size increases
   - Verify size tracking works

6. **Publishing Testing:**
   - Test semantic-release or manual publish
   - Verify version tagging works
   - Test npm publish (dry-run first)
   - Verify published packages are correct

7. **Documentation Review:**
   - Verify CI/CD process is documented
   - Check that visual regression workflow is clear
   - Ensure static analysis thresholds are explained
   - Validate troubleshooting guide is helpful

---

## Update from Subplan 0.13

**Completed in Subplan 0.13:**

- ✅ Accessibility tests implemented (17 tests using jest-axe, all passing)
- ✅ Snapshot tests implemented (20 tests for all size/theme combinations)
- ✅ Performance tests implemented (12 tests covering memory, startup, animation, bundle size)
- ✅ Test coverage improved to 90.77% statements, 82.87% branches (exceeds 90% target, close to 85% branch target)
- ✅ CI workflow created (.github/workflows/ci.yml)
- ✅ All tests pass (250 tests total)
- ✅ No lint errors or warnings
- ✅ Build process verified

**Test Gaps Identified:**

- Framework wrapper tests are basic (file structure and exports only); full React/Vue/Angular tests require framework test setup (React Testing Library, Vue Test Utils, Angular TestBed)
- Some edge cases in theme.js have lower coverage (81.81% statements, 80.79% branches) but are primarily error handling paths

**Performance Findings:**

- Bundle size tracking configured (size-limit package)
- Memory leak tests pass (no leaks detected in 50 create/destroy cycles)
- Animation performance uses CSS transforms (GPU-accelerated)
- Startup performance < 100ms
- Multiple instances (10) created in < 200ms

**Accessibility Issues:**

- All accessibility tests pass (17 tests)
- WCAG 2.1 Level AA compliance verified
- Keyboard navigation verified (no focusable elements, no focus trapping)
- ARIA attributes correctly implemented (role="status", aria-live="polite", aria-label)
- Reduced motion support verified

**CI/CD Status:**

- ✅ Complete CI/CD pipeline with 8 separate jobs
- ✅ Visual regression tests implemented (12 tests)
- ✅ Automated publishing configured (triggers on v\* tags)
- ✅ All quality gates passing (lint, test, build, bundle size, static analysis)
- ✅ Documentation complete (CI_CD.md, README.md updated)

---

## Update Next Subplan (0.17) Tasks

After completing this subplan, update `subplan-0.17.md` with:

1. **CI/CD Issues:**
   - Document any CI pipeline problems
   - Note any performance concerns (CI run time)
   - Record any flaky test issues

2. **Visual Regression Feedback:**
   - Document any false positives
   - Note any missing test scenarios
   - Record any baseline management issues

3. **Static Analysis Findings:**
   - Document any threshold adjustments made
   - Note any code quality issues discovered
   - Record any tooling improvements needed

---

## Success Metrics

- Visual regression tests catch all visual changes
- CI pipeline runs successfully on all PRs
- Static analysis enforces code quality
- Bundle size is tracked and controlled
- Automated publishing works correctly
- Documentation is complete and accurate
