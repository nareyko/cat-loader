# Cat Loader API Reference

## Overview

Cat Loader provides two main APIs for integration:

1. **Factory Function API** - Programmatic creation and control
2. **Web Component API** - Declarative HTML usage

Both APIs share the same underlying implementation and configuration options.

## Factory Function API

### `CatLoader(container, options)`

Creates a new CatLoader instance.

**Parameters:**

- `container` (HTMLElement|string): Container element or CSS selector
- `options` (Object, optional): Configuration options

**Returns:** CatLoader instance with control methods

**Example:**

```javascript
import { CatLoader } from 'cat-loader';

const loader = CatLoader('#my-container', {
  size: 120,
  theme: 'auto',
  label: 'Loading...',
});

loader.start();
```

### Configuration Options

| Option           | Type                    | Default   | Description                                 |
| ---------------- | ----------------------- | --------- | ------------------------------------------- |
| `size`           | number                  | 120       | Size of the loader in pixels                |
| `theme`          | 'auto'\|'light'\|'dark' | 'auto'    | Theme mode (auto detects system preference) |
| `animationSpeed` | number                  | 1.0       | Animation speed multiplier                  |
| `label`          | string                  | ''        | Label text displayed below loader           |
| `ariaLabel`      | string                  | 'Loading' | Accessibility label for screen readers      |

### Instance Methods

#### `start()`

Starts the loader animation.

```javascript
loader.start();
```

#### `stop()`

Stops the loader animation and removes it from the DOM.

```javascript
loader.stop();
```

#### `destroy()`

Completely destroys the loader instance and cleans up resources.

```javascript
loader.destroy();
```

#### `setLabel(text)`

Updates the label text.

**Parameters:**

- `text` (string): New label text

```javascript
loader.setLabel('Processing...');
```

#### `setTheme(theme)`

Updates the theme.

**Parameters:**

- `theme` ('auto'|'light'|'dark'): New theme

```javascript
loader.setTheme('dark');
```

#### `getTheme()`

Returns the current theme.

**Returns:** 'light' or 'dark'

```javascript
const currentTheme = loader.getTheme();
```

#### `getState()`

Returns the current state of the loader.

**Returns:** Object with `isStarted`, `config`, `theme`, and `instanceId`

```javascript
const state = loader.getState();
```

## Web Component API

### `<cat-loader>`

Custom HTML element for declarative usage.

**Attributes:**

- `size` (number): Size in pixels
- `theme` ('auto'|'light'|'dark'): Theme mode
- `animation-speed` (number): Animation speed multiplier
- `label` (string): Label text
- `aria-label` (string): Accessibility label
- `use-shadow-dom` (boolean): Use Shadow DOM for style isolation

**Example:**

```html
<cat-loader size="120" theme="auto" label="Loading..."></cat-loader>
```

### Properties

All attributes are accessible as JavaScript properties:

```javascript
const loader = document.querySelector('cat-loader');
loader.size = 160;
loader.theme = 'dark';
loader.label = 'Processing...';
```

### Methods

Same methods as Factory API: `start()`, `stop()`, `destroy()`, `setLabel()`, `setTheme()`, `getTheme()`, `getState()`

### Events

The loader emits custom events:

#### `cat-loader-start`

Emitted when the loader starts.

**Event Detail:**

```javascript
{
  instanceId: string,
  timestamp: number,
  size: number,
  theme: string
}
```

#### `cat-loader-stop`

Emitted when the loader stops.

**Event Detail:**

```javascript
{
  instanceId: string,
  timestamp: number,
  duration: number
}
```

#### `cat-loader-theme-changed`

Emitted when the theme changes.

**Event Detail:**

```javascript
{
  instanceId: string,
  timestamp: number,
  theme: string
}
```

#### `cat-loader-error`

Emitted when an error occurs.

**Event Detail:**

```javascript
{
  instanceId: string,
  timestamp: number,
  error: Error
}
```

**Example:**

```javascript
const loader = document.querySelector('cat-loader');
loader.addEventListener('cat-loader-start', (e) => {
  console.log('Loader started:', e.detail);
});
```

## Framework Wrappers

### React

```jsx
import { CatLoader } from 'cat-loader/react';

function App() {
  return <CatLoader size={120} theme="auto" label="Loading..." />;
}
```

**Hook:**

```jsx
import { useCatLoader } from 'cat-loader/react';

function App() {
  const containerRef = useRef(null);
  const { start, stop } = useCatLoader(containerRef, {
    size: 120,
    theme: 'auto',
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

**Composable:**

```vue
<script setup>
import { ref } from 'vue';
import { useCatLoader } from 'cat-loader/vue';

const containerRef = ref(null);
const { start, stop } = useCatLoader(
  {
    size: 120,
    theme: 'auto',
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

## Theme API

### `applyCatLoaderTheme(tokens, options)`

Applies design tokens to customize the loader appearance.

**Parameters:**

- `tokens` (Object): Design tokens object
- `options` (Object, optional): Options with `target` (HTMLElement|string) and `theme` ('auto'|'light'|'dark')

**Example:**

```javascript
import { applyCatLoaderTheme } from 'cat-loader';

applyCatLoaderTheme(
  {
    color: {
      fur: {
        primary: { $type: 'color', $value: '#FF5733' },
      },
    },
  },
  {
    target: document.documentElement,
    theme: 'light',
  }
);
```

### `getCurrentTheme()`

Returns the current system theme preference.

**Returns:** 'light' or 'dark'

```javascript
import { getCurrentTheme } from 'cat-loader';

const theme = getCurrentTheme(); // 'light' or 'dark'
```

## Design Tokens

Design tokens can be customized via CSS custom properties or the theme API.

### CSS Custom Properties

```css
:root {
  --cat-color-fur-primary: #f4a460;
  --cat-color-halo-glow: #ffd700;
  --cat-spacing-md: 12px;
}
```

See `docs/1.0.0/tokens-guide.md` for complete token reference.

## TypeScript Definitions

TypeScript definitions are included. Import types:

```typescript
import type { CatLoaderOptions, CatLoaderInstance } from 'cat-loader';
```
