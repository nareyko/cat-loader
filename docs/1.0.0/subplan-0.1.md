# Subplan 0.1 – Repository Foundations & Development Tooling

**Estimated Duration:** 8 hours  
**Dependencies:** None  
**Deliverables:** Working repo with linting, formatting, testing infrastructure, and CI pipeline

---

## User Stories

### Story 0.1.1: As a developer, I need consistent tooling so future code contributions stay clean and reviewable.

- **Acceptance Criteria:**
  - ESLint configured with standard rules for ES2020+ modules
  - Prettier configured with 120 char line length, single quotes, 2-space indent
  - EditorConfig enforces consistent editor settings
  - Husky pre-commit hooks run lint-staged automatically
  - All tooling documented in README and CONTRIBUTING.md

### Story 0.1.2: As a QA engineer, I need baseline test/lint pipelines so regressions are caught from day one.

- **Acceptance Criteria:**
  - Vitest configured for ES modules with jsdom/happy-dom
  - GitHub Actions workflow runs lint and test jobs on PRs
  - Coverage thresholds configured (80% statements, 70% branches)
  - Test structure established (`src/__tests__/`, `tests/integration/`)

---

## Tasks

1. **Initialize Project Structure** (1.5h) ✅ COMPLETE
   - [x] Create `package.json` with `type: "module"`
   - [x] Set up directory structure: `src/`, `docs/`, `tests/`, `dist/`
   - [x] Initialize git repository with `.gitignore`

2. **Configure Linting & Formatting** (2h) ✅ COMPLETE
   - [x] Install and configure ESLint (`@eslint/js` with flat config)
   - [x] Install and configure Prettier with `.prettierrc`
   - [x] Create `.editorconfig` file
   - [x] Add npm scripts: `lint`, `lint:fix`, `format`, `format:check`

3. **Set Up Testing Infrastructure** (2h) ✅ COMPLETE
   - [x] Install Vitest and configure `vitest.config.js`
   - [x] Set up happy-dom for DOM testing
   - [x] Configure coverage with `@vitest/coverage-v8`
   - [x] Create initial test structure (`src/__tests__/`, `tests/integration/`)
   - [x] Add npm scripts: `test`, `test:watch`, `test:coverage`

4. **Configure Git Hooks** (1h) ✅ COMPLETE
   - [x] Install Husky and lint-staged
   - [x] Configure pre-commit hook to run ESLint + Prettier on staged files
   - [x] Configure pre-push hook to run full test suite
   - [x] Test hooks with sample commits

5. **Set Up CI/CD Pipeline** (1h) ✅ COMPLETE
   - [x] Create GitHub Actions workflow (`.github/workflows/ci.yml`)
   - [x] Configure jobs for lint, test (type-check placeholder for later)
   - [x] Document CI process in README
   - [ ] Test workflow with sample PR (requires GitHub repository)

6. **Documentation** (0.5h) ✅ COMPLETE
   - [x] Create `README.md` with setup instructions
   - [x] Create `CONTRIBUTING.md` with tooling guidelines
   - [x] Document npm scripts and development workflow

7. **Update Next Subplan** (0.5h) ✅ COMPLETE
   - [x] Document any environment quirks or workflow gaps discovered
   - [x] Note any tooling decisions that affect future implementation

---

## Refactoring Focus

- **Normalize Scripts:** Ensure all npm scripts follow consistent naming (`lint`, `test`, `build`, etc.)
- **Import Organization:** Set up ESLint rules for import ordering and absolute path resolution
- **Remove Scaffolding:** Clean up any temporary test files or example code once structure is confirmed
- **Documentation Consistency:** Ensure all tooling is documented in one place (CONTRIBUTING.md)

---

## Acceptance Criteria

- ✅ `npm run lint` executes without errors (lints `src/` directory)
- ✅ `npm run format:check` passes with no formatting issues
- ✅ `npm run test` runs successfully with zero test suites (scaffolding only, `passWithNoTests: true`)
- ✅ Pre-commit hook runs lint-staged and prevents commits with lint/format errors
- ✅ Pre-push hook configured to run full test suite
- ✅ GitHub Actions workflow configured for lint and test jobs on PRs
- ✅ Coverage configuration is in place (80% statements, 70% branches thresholds)
- ✅ README and CONTRIBUTING.md are complete and accurate

---

## Gherkin Scenarios

### Scenario 0.1.1: Lint pipeline executes on CI

```
Given the repository has the initial GitHub Actions workflow configuration
When a pull request is opened targeting main
Then the lint job must run automatically
And the lint job must pass with zero errors
And the test job must run and pass with zero test suites
```

### Scenario 0.1.2: Pre-commit hook enforces code quality

```
Given a developer attempts to commit code with ESLint errors
When git commit is executed
Then the pre-commit hook must run ESLint
And the commit must be blocked
And the developer must see error messages indicating what needs to be fixed
```

### Scenario 0.1.3: Test infrastructure is ready

```
Given the Vitest configuration is in place
When npm run test is executed
Then Vitest must start successfully
And the test runner must report zero tests found
And coverage collection must be configured (even if no coverage yet)
```

---

## Quality Testing Actions

1. **Local Verification:**
   - Run `npm install` and verify all dependencies install correctly
   - Execute each npm script individually (`lint`, `format:check`, `test`)
   - Test pre-commit hook by attempting to commit code with lint errors
   - Test pre-push hook by attempting to push with failing tests

2. **CI Verification:**
   - Create a test PR and verify GitHub Actions runs automatically
   - Verify lint and test jobs appear in Actions tab
   - Check that jobs pass on clean codebase
   - Test that jobs fail appropriately when errors are introduced

3. **Documentation Review:**
   - Review README for clarity and completeness
   - Review CONTRIBUTING.md for accuracy
   - Verify all npm scripts are documented
   - Check that setup instructions work for a fresh clone

4. **Tooling Validation:**
   - Verify ESLint rules are appropriate for ES2020+ modules
   - Verify Prettier configuration matches project standards (120 chars, etc.)
   - Verify EditorConfig works in multiple editors (VS Code, Vim, etc.)
   - Verify coverage thresholds are reasonable for future development

---

## Update Next Subplan (0.3) Tasks

After completing this subplan, update `subplan-0.3.md` with:

1. **Environment Notes:**
   - Document any Node.js version requirements discovered
   - Note any platform-specific issues (Windows/Mac/Linux)
   - Record any dependency conflicts or resolutions

2. **Workflow Gaps:**
   - Identify any missing tooling that should be added in 0.3
   - Note any CI/CD improvements needed
   - Document any developer experience issues

3. **Tooling Decisions:**
   - Record why specific ESLint/Prettier configs were chosen
   - Note any trade-offs made (e.g., test runner choice)
   - Document any future tooling considerations

4. **Backlog Items:**
   - Create GitHub issues for any deferred tooling features
   - Note any "nice-to-have" improvements for later phases

---

## Success Metrics

- ✅ All npm scripts execute without errors
- ✅ CI pipeline configured (GitHub Actions workflow ready for PRs)
- ✅ Pre-commit hooks prevent bad code from being committed (tested)
- ✅ Pre-push hooks configured to run tests
- ✅ Documentation is clear and complete (README.md, CONTRIBUTING.md)
- ✅ Team can clone repo and run `npm install && npm run lint` successfully

---

## Completion Summary

**Status:** ✅ COMPLETE  
**Date Completed:** 2024-11-20

### Completed Tasks

1. ✅ Project structure initialized with ES modules
2. ✅ ESLint and Prettier configured with project standards
3. ✅ Vitest testing infrastructure with coverage thresholds
4. ✅ Git hooks (Husky + lint-staged) configured and tested
5. ✅ GitHub Actions CI workflow created
6. ✅ Documentation (README.md, CONTRIBUTING.md) created
7. ✅ Next subplan (0.3) updated with environment notes

### Files Created

- `package.json` - Project configuration with ES modules
- `eslint.config.js` - ESLint flat config for ES2020+ modules
- `.prettierrc` - Prettier config (120 chars, single quotes, 2-space indent)
- `.editorconfig` - Editor configuration
- `vitest.config.js` - Vitest config with happy-dom and coverage
- `.github/workflows/ci.yml` - GitHub Actions CI workflow
- `.husky/pre-commit` - Pre-commit hook (lint-staged)
- `.husky/pre-push` - Pre-push hook (test suite)
- `.lintstagedrc` - Lint-staged configuration
- `README.md` - Project documentation
- `CONTRIBUTING.md` - Contribution guidelines
- `src/index.js` - Placeholder source file
- Directory structure: `src/`, `tests/integration/`, `dist/`

### Verification Results

- ✅ `npm run lint` - Passes (lints src/ directory)
- ✅ `npm run format:check` - Passes (all files formatted)
- ✅ `npm run test` - Passes (zero tests, passWithNoTests enabled)
- ✅ `npm run test:coverage` - Coverage config verified
- ✅ Pre-commit hook - Tested and working
- ✅ All acceptance criteria met

### Notes for Future Subplans

- ESLint configured to lint `src/` directory only
- Vitest configured with `passWithNoTests: true` for initial development
- Type checking and build scripts are placeholders for later subplans
- CI workflow ready but not tested with actual GitHub PR (requires repository setup)
