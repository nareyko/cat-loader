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

**Example with optional features:**

```javascript
import { CatLoader } from 'cat-loader';

const loader = CatLoader('#my-container', {
  size: 120,
  theme: 'auto',
  label: 'Loading...',
  timeout: 5000, // 5 seconds
  enablePerformanceObserver: true,
  printPlaceholder: 'Loading complete',
  onEvent: (eventName, payload) => {
    console.log('Event:', eventName, payload);
    // Send to analytics
  },
});

loader.on('cat-loader-timeout', (payload) => {
  console.warn('Loader timeout:', payload.duration, 'ms');
});

loader.start();
```

### Configuration Options

| Option                      | Type                    | Default   | Description                                 |
| --------------------------- | ----------------------- | --------- | ------------------------------------------- |
| `size`                      | number                  | 120       | Size of the loader in pixels                |
| `theme`                     | 'auto'\|'light'\|'dark' | 'auto'    | Theme mode (auto detects system preference) |
| `animationSpeed`            | number                  | 1.0       | Animation speed multiplier                  |
| `label`                     | string                  | ''        | Label text displayed below loader           |
| `ariaLabel`                 | string                  | 'Loading' | Accessibility label for screen readers      |
| `timeout`                   | number\|null            | null      | Timeout in milliseconds (null = no timeout) |
| `enablePerformanceObserver` | boolean                 | false     | Enable Performance Observer integration     |
| `onEvent`                   | Function\|null          | null      | Callback function for all events            |
| `printPlaceholder`          | string\|null            | null      | Optional text to show in print mode         |
| `silent`                    | boolean                 | false     | Suppress console warnings                   |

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

#### `on(eventName, callback)`

Subscribes to an event.

**Parameters:**

- `eventName` (string): Event name (e.g., 'cat-loader-start', 'cat-loader-stop')
- `callback` (Function): Callback function that receives the event payload

```javascript
loader.on('cat-loader-start', (payload) => {
  console.log('Loader started:', payload);
});
```

#### `off(eventName, callback)`

Unsubscribes from an event.

**Parameters:**

- `eventName` (string): Event name
- `callback` (Function, optional): Callback function to remove. If omitted, removes all callbacks for the event.

```javascript
const handler = (payload) => console.log('Event:', payload);
loader.on('cat-loader-start', handler);
loader.off('cat-loader-start', handler);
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
- `print-placeholder` (string): Optional text to show in print mode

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

**Note:** Web component events are handled via standard DOM event listeners (addEventListener/removeEventListener), not via `on()`/`off()` methods.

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

#### `cat-loader-timeout`

Emitted when the configured timeout is reached (requires `timeout` option).

**Event Detail:**

```javascript
{
  instanceId: string,
  timestamp: number,
  duration: number,  // Duration in milliseconds since start
  timeout: number     // Configured timeout value
}
```

#### `cat-loader-performance-measure`

Emitted when a performance measure is created (requires `enablePerformanceObserver: true`).

**Event Detail:**

```javascript
{
  instanceId: string,
  timestamp: number,
  duration: number,  // Duration in milliseconds
  measureName: string // Performance measure name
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
  --cat-color-collar-base: #ffd700;
  --cat-color-collar-highlight: #ffe44d;
  --cat-spacing-md: 12px;
}
```

See `docs/1.0.0/tokens-guide.md` for complete token reference.

## PII Redaction Utilities

Utilities for redacting sensitive information from event payloads before sending to analytics platforms.

### `redactPII(payload, options)`

Redacts PII from a payload object.

**Parameters:**

- `payload` (Object): Payload object to redact
- `options` (Object, optional): Redaction options
  - `fieldsToRedact` (Array<string>): Fields to redact (default: ['userId', 'sessionId', 'email', 'phone', 'ipAddress', 'userAgent'])
  - `hashInstanceId` (boolean): Whether to hash instanceId (default: false)
  - `removeRedacted` (boolean): Whether to remove redacted fields or set to '[REDACTED]' (default: true)
  - `customRedactor` (Function): Custom redaction function `(payload) => redactedPayload`

**Returns:** Redacted payload object

**Example:**

```javascript
import { redactPII } from 'cat-loader/react'; // or 'cat-loader/vue', 'cat-loader/angular'

const payload = {
  instanceId: 'cat-loader-123',
  userId: 'user-456',
  sessionId: 'session-789',
  duration: 5000,
};

const redacted = redactPII(payload, {
  hashInstanceId: true,
  fieldsToRedact: ['userId', 'sessionId'],
});
// Result: { instanceId: 'hashed-id', duration: 5000 }
```

### `createRedactedEventHandler(options)`

Creates a redaction function for use with `onEvent` callback.

**Parameters:**

- `options` (Object): Same options as `redactPII()`

**Returns:** Function `(eventName, payload) => { eventName, payload: redactedPayload }`

**Example:**

```javascript
import { createRedactedEventHandler } from 'cat-loader/react';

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
import { redactPII, createRedactedEventHandler } from 'cat-loader/react';

// Vue
import { redactPII, createRedactedEventHandler } from 'cat-loader/vue';

// Angular
import { redactPII, createRedactedEventHandler } from 'cat-loader/angular';
```

## TypeScript Definitions

TypeScript definitions are included. Import types:

```typescript
import type { CatLoaderOptions, CatLoaderInstance } from 'cat-loader';
```
