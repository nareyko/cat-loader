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

1. **Initialize Project Structure** (1.5h) ⏳ IN PROGRESS
   - [ ] Create `package.json` with `type: "module"`
   - [ ] Set up directory structure: `src/`, `docs/`, `tests/`, `dist/`
   - [ ] Initialize git repository with `.gitignore`

2. **Configure Linting & Formatting** (2h) ⏳ PENDING
   - [ ] Install and configure ESLint (`eslint-config-standard` or `@eslint/js`)
   - [ ] Install and configure Prettier with `.prettierrc`
   - [ ] Create `.editorconfig` file
   - [ ] Add npm scripts: `lint`, `lint:fix`, `format`, `format:check`

3. **Set Up Testing Infrastructure** (2h) ⏳ PENDING
   - [ ] Install Vitest and configure `vitest.config.js`
   - [ ] Set up jsdom/happy-dom for DOM testing
   - [ ] Configure coverage with `c8` or `nyc`
   - [ ] Create initial test structure and example test file
   - [ ] Add npm scripts: `test`, `test:watch`, `test:coverage`

4. **Configure Git Hooks** (1h) ⏳ PENDING
   - [ ] Install Husky and lint-staged
   - [ ] Configure pre-commit hook to run ESLint + Prettier on staged files
   - [ ] Configure pre-push hook to run full test suite
   - [ ] Test hooks with sample commits

5. **Set Up CI/CD Pipeline** (1h) ⏳ PENDING
   - [ ] Create GitHub Actions workflow (`.github/workflows/ci.yml`)
   - [ ] Configure jobs for lint, test, type-check (placeholder)
   - [ ] Test workflow with sample PR
   - [ ] Document CI process in README

6. **Documentation** (0.5h) ⏳ PENDING
   - [ ] Create `README.md` with setup instructions
   - [ ] Create `CONTRIBUTING.md` with tooling guidelines
   - [ ] Document npm scripts and development workflow

7. **Update Next Subplan** (0.5h) ⏳ PENDING
   - [ ] Document any environment quirks or workflow gaps discovered
   - [ ] Create issues/notes for Subplan 0.3 backlog refinement
   - [ ] Note any tooling decisions that affect future implementation

---

## Refactoring Focus

- **Normalize Scripts:** Ensure all npm scripts follow consistent naming (`lint`, `test`, `build`, etc.)
- **Import Organization:** Set up ESLint rules for import ordering and absolute path resolution
- **Remove Scaffolding:** Clean up any temporary test files or example code once structure is confirmed
- **Documentation Consistency:** Ensure all tooling is documented in one place (CONTRIBUTING.md)

---

## Acceptance Criteria

- ✅ `npm run lint` executes without errors on empty repo
- ✅ `npm run format:check` passes with no formatting issues
- ✅ `npm run test` runs successfully with zero test suites (scaffolding only)
- ✅ Pre-commit hook prevents commits with lint/format errors
- ✅ GitHub Actions workflow runs lint and test jobs automatically on PRs
- ✅ Coverage configuration is in place (even if no tests yet)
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

- All npm scripts execute without errors
- CI pipeline runs successfully on every PR
- Pre-commit hooks prevent bad code from being committed
- Documentation is clear and complete
- Team can clone repo and run `npm install && npm run lint` successfully
