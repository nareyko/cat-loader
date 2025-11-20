# Cat Loader

<div align="center">

![Cat Loader Example](assets/fallback.svg)

**A lightweight, accessible loading indicator component with zero dependencies**

[![Version](https://img.shields.io/npm/v/cat-loader.svg)](https://www.npmjs.com/package/cat-loader)
[![License](https://img.shields.io/npm/l/cat-loader.svg)](LICENSE)
[![Node](https://img.shields.io/node/v/cat-loader.svg)](package.json)

[Installation](#installation) • [Quick Start](#quick-start) • [Documentation](#documentation) • [Examples](#examples) • [Contributing](#contributing)

</div>

## Features

- 🎨 **Beautiful Animation** - Smooth cat loader with protective collar animation
- ♿ **Accessible** - WCAG 2.1 Level AA compliant with full screen reader support
- 🎯 **Zero Dependencies** - Pure vanilla JavaScript, no framework required
- 📦 **Lightweight** - <8KB gzipped bundle size
- 🎭 **Framework Support** - React, Vue 3, and Angular wrappers included
- 🌓 **Theme Support** - Auto-detects light/dark mode, manual override available
- 🎛️ **Customizable** - Design tokens system for easy theming
- 🔒 **Privacy-Friendly** - Built-in PII redaction for analytics
- 📊 **Observable** - Performance tracking and timeout detection
- 🖨️ **Print-Friendly** - Automatic print styles with optional placeholder text
- 🎪 **Shadow DOM** - Full support for style isolation
- ♿ **Accessibility** - Respects `prefers-reduced-motion`, `prefers-contrast`, and more

## Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
  - [Factory API](#factory-api)
  - [Web Component](#web-component)
  - [React](#react)
  - [Vue 3](#vue-3)
  - [Angular](#angular)
- [Examples](#examples)
  - [Complete Example](#complete-example)
  - [Configuration Options](#configuration-options)
  - [Optional Features](#optional-features)
- [Advanced Usage](#advanced-usage)
  - [CDN Usage](#cdn-usage)
  - [Design Tokens](#design-tokens)
  - [Shadow DOM](#shadow-dom)
  - [Print Styles](#print-styles)
- [Documentation](#documentation)
- [Browser Support](#browser-support)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)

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

## Examples

### Complete Example

Here's a complete example showing how to use Cat Loader in a real-world scenario with async data loading:

```javascript
import { CatLoader } from 'cat-loader';

// Create loader instance
const loader = CatLoader('#app-container', {
  size: 120,
  theme: 'auto',
  label: 'Loading data...',
  timeout: 10000, // 10 seconds
  enablePerformanceObserver: true,
  onEvent: (eventName, payload) => {
    // Track loader events for analytics
    console.log(`Loader event: ${eventName}`, payload);
  },
});

// Listen for timeout events
loader.on('cat-loader-timeout', (payload) => {
  console.warn('Loading is taking longer than expected:', payload.duration, 'ms');
  // Optionally show a message to the user
});

// Start loading
loader.start();

// Simulate async data loading
async function loadData() {
  try {
    const response = await fetch('/api/data');
    const data = await response.json();

    // Stop loader when data is loaded
    loader.stop();

    // Render your data
    renderData(data);
  } catch (error) {
    // Stop loader on error
    loader.stop();
    console.error('Failed to load data:', error);
  }
}

// Call the async function
loadData();
```

**React Example:**

```jsx
import { useState, useEffect } from 'react';
import { CatLoader } from 'cat-loader/react';

function DataLoader() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/data');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <div>
      {loading ? (
        <CatLoader
          size={120}
          theme="auto"
          label="Loading data..."
          timeout={10000}
          enablePerformanceObserver={true}
          onTimeout={(e) => console.warn('Timeout:', e.detail)}
        />
      ) : (
        <div>{/* Render your data */}</div>
      )}
    </div>
  );
}
```

### Configuration Options

#### Size Options

The loader supports different sizes:

```javascript
// Small (80px)
const smallLoader = CatLoader('#container', { size: 80 });

// Default (120px)
const defaultLoader = CatLoader('#container', { size: 120 });

// Large (160px)
const largeLoader = CatLoader('#container', { size: 160 });
```

#### Theme Options

```javascript
// Auto-detect system theme
const autoLoader = CatLoader('#container', { theme: 'auto' });

// Force light theme
const lightLoader = CatLoader('#container', { theme: 'light' });

// Force dark theme
const darkLoader = CatLoader('#container', { theme: 'dark' });
```

#### Animation Speed

Control the animation speed:

```javascript
// Slower (0.5x speed)
const slowLoader = CatLoader('#container', { animationSpeed: 0.5 });

// Normal (1x speed)
const normalLoader = CatLoader('#container', { animationSpeed: 1.0 });

// Faster (2x speed)
const fastLoader = CatLoader('#container', { animationSpeed: 2.0 });
```

#### Dynamic Updates

Update loader properties at runtime:

```javascript
const loader = CatLoader('#container', { size: 120, label: 'Loading...' });
loader.start();

// Update label dynamically
loader.setLabel('Almost done...');

// Change theme
loader.setTheme('dark');

// Stop when done
loader.stop();
```

### Optional Features

#### Timeout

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

#### Performance Observer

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

#### Event Callback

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

#### PII Redaction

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

## Advanced Usage

### CDN Usage

You can use Cat Loader directly from a CDN without npm:

```html
<!DOCTYPE html>
<html>
  <head>
    <link rel="stylesheet" href="https://unpkg.com/cat-loader@1.0.0/dist/tokens.css" />
  </head>
  <body>
    <div id="loader-container"></div>

    <script type="module">
      import { CatLoader } from 'https://unpkg.com/cat-loader@1.0.0/dist/index.js';

      const loader = CatLoader('#loader-container', {
        size: 120,
        theme: 'auto',
        label: 'Loading...',
      });

      loader.start();
    </script>
  </body>
</html>
```

**Web Component via CDN:**

```html
<!DOCTYPE html>
<html>
  <head>
    <link rel="stylesheet" href="https://unpkg.com/cat-loader@1.0.0/dist/tokens.css" />
  </head>
  <body>
    <script type="module">
      import 'https://unpkg.com/cat-loader@1.0.0/dist/index.js';
    </script>

    <cat-loader size="120" theme="auto" label="Loading..."></cat-loader>
  </body>
</html>
```

### Design Tokens

Customize the loader appearance using CSS custom properties:

```css
.my-loader {
  --cat-color-fur-primary: #ff6b6b;
  --cat-color-fur-border: #c92a2a;
  --cat-color-collar-base: #4ecdc4;
  --cat-color-collar-highlight: #45b7b8;
  --cat-motion-easing-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
```

```javascript
const loader = CatLoader('.my-loader', { size: 120 });
loader.start();
```

See the [Design Tokens Guide](docs/1.0.0/tokens-guide.md) for a complete list of available tokens.

### Shadow DOM

Cat Loader works seamlessly with Shadow DOM for style isolation:

```javascript
const shadowHost = document.createElement('div');
const shadowRoot = shadowHost.attachShadow({ mode: 'open' });
document.body.appendChild(shadowHost);

// Create loader in shadow DOM
const loader = CatLoader(shadowRoot, {
  size: 120,
  theme: 'auto',
});

loader.start();
```

**Web Component in Shadow DOM:**

```html
<div id="shadow-host"></div>

<script>
  const host = document.getElementById('shadow-host');
  const shadow = host.attachShadow({ mode: 'open' });
  shadow.innerHTML = '<cat-loader size="120" theme="auto"></cat-loader>';
</script>
```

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

- 📚 [API Reference](docs/API.md) - Complete API documentation with all methods, props, and events
- ♿ [Accessibility Report](docs/ACCESSIBILITY_REPORT.md) - WCAG 2.1 Level AA compliance documentation
- 🎨 [Design Tokens Guide](docs/1.0.0/tokens-guide.md) - Complete guide to customizing appearance
- 📊 [Analytics Integration](docs/1.0.0/analytics-integration.md) - Guide for analytics integration

## Browser Support

Cat Loader supports all modern browsers:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Requirements:**

- ES modules support
- CSS custom properties support
- Shadow DOM support (for web component API)

## Development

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

### Available Scripts

- `npm run lint` - Run ESLint to check for code issues
- `npm run lint:fix` - Run ESLint and automatically fix issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check if code is formatted correctly
- `npm run test` - Run tests once
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run test:visual` - Run visual regression tests
- `npm run test:visual:update` - Update visual regression snapshots
- `npm run build` - Build the project
- `npm run ci:test` - Run CI workflow locally (lint, format check, test, and coverage)
- `npm run ci:full` - Run all quality checks (lint, format, test, coverage, duplicates, deps, size)

### CI/CD

The project uses GitHub Actions for continuous integration. The CI pipeline runs on every pull request and push to main/master branches:

- **Lint job**: Runs ESLint (with complexity rules) and Prettier checks
- **Type Check job**: Validates TypeScript/JSDoc types (placeholder for future implementation)
- **Test job**: Runs the test suite with coverage reports (matrix testing on Node.js 18.x and 20.x)
- **Visual Regression job**: Runs Playwright screenshot tests to detect visual changes
- **Build job**: Verifies production build completes successfully
- **Bundle Size job**: Enforces bundle size limit (<15KB gzipped)
- **Static Analysis job**: Runs jscpd (duplicate detection, <5% threshold) and depcheck (unused dependencies)
- **Publish job**: Automatically publishes to npm on version tags (v\*)

See [CI/CD Documentation](docs/CI_CD.md) for more details.

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on contributing to this project.

## Author

**Vadim Nareyko**  
<vadim@nareyko.com>

## License

This project is licensed under the **GNU General Public License v3.0 (GPL-3.0)**.

For commercial use or proprietary projects that cannot comply with GPL-3.0, a commercial license is available by request. Please contact **Vadim Nareyko** at **vadim@nareyko.com** for commercial licensing options.

---

<div align="center">

Made with ❤️ by [Vadim Nareyko](mailto:vadim@nareyko.com)

</div>
