# CI/CD Pipeline Documentation

## Overview

The Cat Loader project uses GitHub Actions for continuous integration and deployment. The pipeline ensures code quality, tests all functionality, and automatically publishes to npm on version tags.

## Pipeline Jobs

### 1. Lint Job

- **Purpose**: Validates code style and catches syntax errors
- **Commands**: `npm run lint`, `npm run format:check`
- **Runs on**: Every push and pull request
- **Node.js version**: 20.x

### 2. Type Check Job

- **Purpose**: Validates TypeScript/JSDoc types (placeholder for future implementation)
- **Commands**: `npm run type-check`
- **Runs on**: Every push and pull request
- **Node.js version**: 20.x

### 3. Test Job

- **Purpose**: Runs unit and integration tests with coverage
- **Commands**: `npm test`, `npm run test:coverage`
- **Runs on**: Every push and pull request
- **Matrix testing**: Node.js 18.x and 20.x
- **Artifacts**: Coverage reports uploaded for Node.js 20.x

### 4. Visual Regression Job

- **Purpose**: Detects visual changes in loader appearance
- **Commands**: `npm run test:visual`
- **Runs on**: Every push and pull request
- **Node.js version**: 20.x
- **Browsers**: Chromium (via Playwright)
- **Artifacts**: Screenshot diffs uploaded on failure

### 5. Build Job

- **Purpose**: Verifies production build completes successfully
- **Commands**: `npm run build`
- **Runs on**: Every push and pull request
- **Node.js version**: 20.x
- **Artifacts**: Build artifacts (dist/) uploaded

### 6. Bundle Size Job

- **Purpose**: Enforces bundle size limit
- **Commands**: `npm run check:size`
- **Runs on**: Every push and pull request
- **Dependencies**: Requires build job to complete
- **Limit**: 15KB gzipped

### 7. Static Analysis Job

- **Purpose**: Detects code quality issues
- **Commands**:
  - `npm run check:duplicates` (jscpd, <5% threshold)
  - `npm run check:deps` (depcheck)
- **Runs on**: Every push and pull request
- **Node.js version**: 20.x
- **Artifacts**: Static analysis reports uploaded

### 8. Publish Job

- **Purpose**: Automatically publishes to npm on version tags
- **Triggers**: Only on tags matching `v*` (e.g., `v1.0.0`)
- **Dependencies**: All other jobs must pass
- **Commands**: `npm publish`
- **Requirements**: NPM_TOKEN secret must be configured in GitHub repository settings

## Visual Regression Testing

### Overview

Visual regression tests use Playwright to capture screenshots of loader states and compare them against baseline images.

### Test Coverage

- **Themes**: Light, dark, and auto themes
- **Sizes**: 80px, 120px, 160px
- **Reduced Motion**: Tests accessibility preference
- **Shadow DOM**: Tests shadow DOM mode
- **Combinations**: Theme and size combinations

### Updating Baselines

When making intentional visual changes, update baseline screenshots:

```bash
npm run test:visual:update
```

This will update all baseline images in `tests/visual/visual-regression.spec.js-snapshots/`.

### Baseline Update Process

1. Make intentional visual changes
2. Run `npm run test:visual:update`
3. Review the updated screenshots
4. Commit the updated baseline images
5. Create a PR with the changes

### CI Behavior

- Visual regression tests run on every PR
- If screenshots differ, CI fails
- Diff artifacts are uploaded for review
- PRs are blocked until baselines are updated or changes are approved

## Static Analysis

### jscpd (Duplicate Code Detection)

- **Threshold**: 5% maximum duplication
- **Configuration**: `.jscpdrc.json`
- **Command**: `npm run check:duplicates`
- **Output**: HTML report in `report/html/`

### depcheck (Unused Dependencies)

- **Purpose**: Identifies unused dependencies
- **Command**: `npm run check:deps`
- **Ignored packages**: Framework dependencies (vue, react, @angular/core) and dev tools

### ESLint Complexity Rules

- **Max complexity**: 30
- **Max depth**: 4
- **Max lines per function**: 120
- **Max params**: 5
- **Max nested callbacks**: 3 (5 for test files)

## Bundle Size Enforcement

### Configuration

- **Tool**: size-limit with @size-limit/preset-small-lib
- **Configuration**: `.size-limit.json`
- **Limit**: 15KB gzipped
- **Command**: `npm run check:size`

### Current Size

- **Size**: ~7.21 KB gzipped (as of latest build)
- **Status**: Well below 15KB limit

## Automated Publishing

### Process

1. Create a version tag (e.g., `v1.0.0`)
2. Push tag to repository
3. CI pipeline runs all quality gates
4. If all gates pass, package is published to npm
5. Published package includes only `dist/` directory

### Requirements

- NPM_TOKEN secret must be configured in GitHub repository settings
- All CI jobs must pass
- Tag must match pattern `v*`

### Manual Publishing

If automated publishing fails, you can publish manually:

```bash
npm run build
npm publish
```

## Troubleshooting

### Visual Regression Tests Fail

1. Check if changes are intentional
2. If intentional, update baselines: `npm run test:visual:update`
3. If unintentional, investigate the visual changes
4. Review diff artifacts in CI artifacts

### Static Analysis Fails

- **jscpd**: Reduce code duplication below 5%
- **depcheck**: Remove unused dependencies or add to ignore list
- **ESLint complexity**: Refactor complex functions

### Bundle Size Exceeds Limit

1. Analyze bundle with `npm run check:size`
2. Identify large dependencies
3. Consider code splitting or removing unused code
4. Optimize imports

### CI Pipeline Timeout

- Visual regression tests may take time
- Ensure web server starts correctly
- Check Playwright browser installation
- Review test timeouts in `playwright.config.js`

## Local Testing

Test the CI pipeline locally:

```bash
# Run all CI checks
npm run ci:full

# Run individual checks
npm run lint
npm run format:check
npm test
npm run test:coverage
npm run test:visual
npm run build
npm run check:size
npm run check:duplicates
npm run check:deps
```
