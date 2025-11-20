# Cat Loader

A lightweight, accessible loading indicator component.

![Cat Loader Example](assets/fallback.svg)

## Installation

```bash
npm install cat-loader
```

## Quick Start

### Factory API

```javascript
import { CatLoader } from 'cat-loader';

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
  label: 'Loading...',
});

loader.start();
```

### Web Component

```html
<cat-loader size="120" theme="auto" label="Loading..."></cat-loader>
```

### React

```jsx
import { CatLoader } from 'cat-loader/react';

function App() {
  return <CatLoader size={120} theme="auto" label="Loading..." />;
}
```

**React Hook:**

```jsx
import { useCatLoader } from 'cat-loader/react';
import { useRef } from 'react';

function App() {
  const containerRef = useRef(null);
  const { start, stop } = useCatLoader(containerRef, {
    size: 120,
    theme: 'auto',
    timeout: 5000,
    enablePerformanceObserver: true,
  });

  return <div ref={containerRef} />;
}
```

### Vue 3

```vue
<template>
  <CatLoader :size="120" theme="auto" label="Loading..." />
</template>

<script setup>
import { CatLoader } from 'cat-loader/vue';
</script>
```

**Vue Composable:**

```vue
<template>
  <div ref="containerRef"></div>
</template>

<script setup>
import { ref } from 'vue';
import { useCatLoader } from 'cat-loader/vue';

const containerRef = ref(null);
const { start, stop } = useCatLoader(
  {
    size: 120,
    theme: 'auto',
    timeout: 5000,
    enablePerformanceObserver: true,
  },
  containerRef
);
</script>
```

### Angular

```typescript
import { CatLoaderComponent } from 'cat-loader/angular';

@Component({
  template: '<cat-loader [size]="120" theme="auto" label="Loading..."></cat-loader>',
  imports: [CatLoaderComponent],
})
export class AppComponent {}
```

**Angular with Optional Features:**

```typescript
import { CatLoaderComponent } from 'cat-loader/angular';

@Component({
  template: `
    <cat-loader
      [size]="120"
      theme="auto"
      [timeout]="5000"
      [enablePerformanceObserver]="true"
      (timeoutEvent)="handleTimeout($event)"
      (performanceMeasure)="handlePerformance($event)"
    ></cat-loader>
  `,
  imports: [CatLoaderComponent],
})
export class AppComponent {
  handleTimeout(event: any) {
    console.log('Timeout:', event);
  }
  handlePerformance(event: any) {
    console.log('Performance:', event);
  }
}
```

## Optional Features

### Timeout

Configure a timeout to detect when the loader runs longer than expected:

```javascript
const loader = CatLoader('#container', {
  size: 120,
  timeout: 5000, // 5 seconds
});

loader.on('cat-loader-timeout', (payload) => {
  console.warn('Loader timeout:', payload.duration, 'ms');
});
```

**React:**

```jsx
<CatLoader size={120} timeout={5000} onTimeout={(e) => console.log('Timeout:', e.detail)} />
```

**Vue:**

```vue
<CatLoader :size="120" :timeout="5000" @timeout="handleTimeout" />
```

### Performance Observer

Enable automatic performance tracking:

```javascript
const loader = CatLoader('#container', {
  size: 120,
  enablePerformanceObserver: true,
});

loader.on('cat-loader-performance-measure', (payload) => {
  console.log('Performance measure:', payload.duration, 'ms');
});
```

**React:**

```jsx
<CatLoader
  size={120}
  enablePerformanceObserver={true}
  onPerformanceMeasure={(e) => console.log('Performance:', e.detail)}
/>
```

### Event Callback

Use `onEvent` for analytics integration:

```javascript
const loader = CatLoader('#container', {
  size: 120,
  onEvent: (eventName, payload) => {
    // Send to analytics platform
    analytics.track(`cat-loader-${eventName}`, payload);
  },
});
```

**React:**

```jsx
<CatLoader
  size={120}
  onEvent={(eventName, payload) => {
    analytics.track(`cat-loader-${eventName}`, payload);
  }}
/>
```

### PII Redaction

Redact sensitive information before sending events to analytics:

```javascript
import { redactPII, createRedactedEventHandler } from 'cat-loader/react';

// Option 1: Manual redaction
const redacted = redactPII(payload, {
  hashInstanceId: true,
  fieldsToRedact: ['userId', 'sessionId'],
});

// Option 2: Create event handler with redaction
const redactedHandler = createRedactedEventHandler({
  hashInstanceId: true,
  fieldsToRedact: ['userId'],
});

const loader = CatLoader('#container', {
  size: 120,
  onEvent: (eventName, payload) => {
    const { payload: redacted } = redactedHandler(eventName, payload);
    analytics.track(`cat-loader-${eventName}`, redacted);
  },
});
```

**Available in all frameworks:**

```javascript
// React
import { redactPII } from 'cat-loader/react';

// Vue
import { redactPII } from 'cat-loader/vue';

// Angular
import { redactPII } from 'cat-loader/angular';
```

## Print Styles & Static Fallbacks

### Print Styles

The loader automatically hides when printing pages. You can optionally show placeholder text in print mode:

```javascript
const loader = CatLoader('#container', {
  size: 120,
  printPlaceholder: 'Loading complete', // Optional text shown in print mode
});
```

**React:**

```jsx
<CatLoader size={120} printPlaceholder="Loading complete" />
```

**Vue:**

```vue
<CatLoader :size="120" print-placeholder="Loading complete" />
```

**Angular:**

```typescript
<cat-loader [size]="120" printPlaceholder="Loading complete"></cat-loader>
```

**Toggling Loader Before Printing:**

If you need to stop the loader before printing, you can listen to the `beforeprint` event:

```javascript
const loader = CatLoader('#container', { size: 120 });

window.addEventListener('beforeprint', () => {
  loader.stop();
});

window.addEventListener('afterprint', () => {
  loader.start();
});
```

**React:**

```jsx
useEffect(() => {
  const handleBeforePrint = () => loaderRef.current?.stop();
  const handleAfterPrint = () => loaderRef.current?.start();

  window.addEventListener('beforeprint', handleBeforePrint);
  window.addEventListener('afterprint', handleAfterPrint);

  return () => {
    window.removeEventListener('beforeprint', handleBeforePrint);
    window.removeEventListener('afterprint', handleAfterPrint);
  };
}, []);
```

### Static Fallback Assets

For no-JavaScript contexts (e.g., CSP-restricted emails), use the static fallback SVG:

```html
<!-- Static fallback (no JavaScript required) -->
<img src="./assets/fallback.svg" alt="Loading..." width="120" height="120" />
```

The fallback SVG is located at `assets/fallback.svg` and can be used in environments where JavaScript is disabled or blocked.

### Media Query Support

The loader respects user accessibility preferences:

- **`prefers-contrast: more`** - Increases contrast ratios and adds stroke outlines for better visibility
- **`prefers-reduced-transparency: reduce`** - Reduces collar blur and transparency effects
- **`prefers-reduced-motion: reduce`** - Slows down or disables animations

These preferences are automatically detected and applied. No configuration needed.

## Documentation

- [API Reference](docs/API.md)
- [Accessibility Report](docs/ACCESSIBILITY_REPORT.md)
- [Design Tokens Guide](docs/1.0.0/tokens-guide.md)

## Development Setup

### Prerequisites

- Node.js >= 18.0.0
- npm

### Setup

1. Clone the repository:

```bash
git clone <repository-url>
cd cat-loader
```

2. Install dependencies:

```bash
npm install
```

3. Run linting:

```bash
npm run lint
```

4. Run tests:

```bash
npm run test
```

## Available Scripts

- `npm run lint` - Run ESLint to check for code issues
- `npm run lint:fix` - Run ESLint and automatically fix issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check if code is formatted correctly
- `npm run test` - Run tests once
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run ci:test` - Run CI workflow locally (lint, format check, test, and coverage)

## CI/CD

The project uses GitHub Actions for continuous integration. The CI pipeline runs on every pull request and push to main/master branches:

- **Lint job**: Runs ESLint (with complexity rules) and Prettier checks
- **Type Check job**: Validates TypeScript/JSDoc types (placeholder for future implementation)
- **Test job**: Runs the test suite with coverage reports (matrix testing on Node.js 18.x and 20.x)
- **Visual Regression job**: Runs Playwright screenshot tests to detect visual changes
- **Build job**: Verifies production build completes successfully
- **Bundle Size job**: Enforces bundle size limit (<15KB gzipped)
- **Static Analysis job**: Runs jscpd (duplicate detection, <5% threshold) and depcheck (unused dependencies)
- **Publish job**: Automatically publishes to npm on version tags (v\*)

### Visual Regression Testing

Visual regression tests use Playwright to capture screenshots of all key loader states:

- Light/dark/auto themes
- Different sizes (80px, 120px, 160px)
- Reduced motion mode
- Shadow DOM mode

To update baseline screenshots after intentional visual changes:

```bash
npm run test:visual:update
```

### Static Analysis

The project enforces code quality through:

- **jscpd**: Detects duplicate code (threshold: <5%)
- **depcheck**: Identifies unused dependencies
- **ESLint complexity rules**: Max complexity 30, max depth 4, max lines per function 120

### Bundle Size

Bundle size is enforced at 15KB gzipped. Check current size:

```bash
npm run check:size
```

You can test the CI workflow locally using `npm run ci:test` or `npm run ci:full` (includes all quality checks). The CI workflow is also tested during commits (pre-commit hook runs lint/format checks) and can be run manually.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on contributing to this project.

## Author

Vadim Nareyko <vadim@nareyko.com>

## License

This project is licensed under the **GNU General Public License v3.0 (GPL-3.0)**.

For commercial use or proprietary projects that cannot comply with GPL-3.0, a commercial license is available by request. Please contact **Vadim Nareyko** at **vadim@nareyko.com** for commercial licensing options.
