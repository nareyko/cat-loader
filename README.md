# Cat Loader

A lightweight, accessible loading indicator component.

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

### Vue 3

```vue
<template>
  <CatLoader :size="120" theme="auto" label="Loading..." />
</template>

<script setup>
import { CatLoader } from 'cat-loader/vue';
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

- **Lint job**: Runs ESLint and Prettier checks
- **Test job**: Runs the test suite and generates coverage reports

You can test the CI workflow locally using `npm run ci:test`, which runs the same commands as the GitHub Actions workflow. The CI workflow is also tested during commits (pre-commit hook runs lint/format checks) and can be run manually.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on contributing to this project.

## Author

Vadim Nareyko <vadim@nareyko.com>

## License

This project is licensed under the **GNU General Public License v3.0 (GPL-3.0)**.

For commercial use or proprietary projects that cannot comply with GPL-3.0, a commercial license is available by request. Please contact **Vadim Nareyko** at **vadim@nareyko.com** for commercial licensing options.
