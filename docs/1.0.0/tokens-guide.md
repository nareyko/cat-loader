# Cat Loader Design Tokens Guide

**Version:** 1.0.0  
**Last Updated:** 2025

This guide explains how to use and override Cat Loader design tokens for theming and customization.

---

## Table of Contents

1. [Token Structure](#token-structure)
2. [CSS Custom Properties](#css-custom-properties)
3. [Runtime Theme Overrides](#runtime-theme-overrides)
4. [CSS Modules Integration](#css-modules-integration)
5. [CSS-in-JS Integration](#css-in-js-integration)
6. [Shadow DOM Usage](#shadow-dom-usage)
7. [Token Versioning](#token-versioning)

---

## Token Structure

Cat Loader uses the [W3C Design Tokens Community Group](https://design-tokens.github.io/community-group/format/) standard format.

### Token Categories

1. **Color Tokens** - Colors for cat fur, collar, background, and labels
2. **Spacing Tokens** - Spacing values (xs, sm, md, lg, xl)
3. **Radius Tokens** - Border radius values (circle, soft, badge)
4. **Motion Tokens** - Animation durations and easing functions
5. **Typography Tokens** - Font families, sizes, weights, and line heights

### Token File Location

- **JSON Format:** `src/tokens.json`
- **CSS Format:** `src/tokens.css`

### Example Token Structure

```json
{
  "cat-loader": {
    "color": {
      "cat": {
        "fur": {
          "primary": {
            "$type": "color",
            "$value": "#F4A460",
            "light": { "$type": "color", "$value": "#F4A460" },
            "dark": { "$type": "color", "$value": "#E8956F" }
          }
        }
      }
    }
  }
}
```

### Naming Conventions

- Tokens use dot notation for hierarchy: `color.cat.fur.primary`
- CSS custom properties use kebab-case: `--cat-color-fur-primary`
- All tokens are prefixed with `cat-` to avoid conflicts

---

## CSS Custom Properties

All tokens are available as CSS custom properties on `:root` and theme-specific classes.

### Default Theme (Light Mode)

```css
:root {
  --cat-color-fur-primary: #f4a460;
  --cat-color-collar-base: #ffd700;
  --cat-color-collar-highlight: #ffe44d;
  --cat-spacing-xs: 4px;
  --cat-spacing-sm: 8px;
  /* ... more tokens ... */
}
```

### Theme-Specific Overrides

```css
.cat-loader--light {
  --cat-color-fur-primary: #f4a460;
  --cat-color-collar-base: #ffd700;
  --cat-color-collar-highlight: #ffe44d;
}

.cat-loader--dark {
  --cat-color-fur-primary: #e8956f;
  --cat-color-collar-base: #ffa500;
  --cat-color-collar-highlight: #ffb84d;
}
```

### Using Tokens in Your CSS

```css
.my-loader-wrapper {
  /* Override spacing */
  --cat-spacing-md: 16px;

  /* Override colors */
  --cat-color-fur-primary: #ff5733;
  --cat-color-collar-base: #ffd700;
  --cat-color-collar-highlight: #ffe44d;
}

/* Use tokens in your styles */
.custom-loader {
  padding: var(--cat-spacing-md);
  background-color: var(--cat-color-fur-primary);
  border-radius: var(--cat-radius-soft);
}
```

---

## Runtime Theme Overrides

Use the `applyCatLoaderTheme()` function to apply token overrides at runtime.

### Basic Usage

```javascript
import { applyCatLoaderTheme } from '@cat-loader/core';

// Apply custom color tokens
applyCatLoaderTheme({
  color: {
    cat: {
      fur: {
        primary: { $type: 'color', $value: '#FF5733' },
      },
    },
  },
});
```

### Partial Overrides

You can override only specific token categories:

```javascript
// Override only spacing
applyCatLoaderTheme({
  spacing: {
    xs: { $type: 'dimension', $value: '8px' },
    sm: { $type: 'dimension', $value: '12px' },
  },
});
```

### Theme-Specific Overrides

```javascript
// Apply dark theme tokens
applyCatLoaderTheme(
  {
    color: {
      cat: {
        fur: {
          primary: {
            $type: 'color',
            $value: '#F4A460',
            dark: { $type: 'color', $value: '#E8956F' },
          },
        },
      },
    },
  },
  { theme: 'dark' }
);
```

### Target Specific Elements

```javascript
// Apply to specific container
const container = document.querySelector('#my-loader');
applyCatLoaderTheme(tokens, { target: container });

// Or use CSS selector
applyCatLoaderTheme(tokens, { target: '#my-loader' });
```

### Error Handling

```javascript
try {
  applyCatLoaderTheme({
    color: {
      primary: { $type: 'color', $value: 'invalid-color' },
    },
  });
} catch (error) {
  console.error('Invalid tokens:', error.message);
  // Error message will indicate which tokens are invalid
}
```

---

## CSS Modules Integration

### Import Tokens CSS

```css
/* styles.module.css */
@import '@cat-loader/core/dist/tokens.css';

.myLoader {
  /* Override tokens */
  --cat-color-fur-primary: #ff5733;
  --cat-spacing-md: 20px;
}
```

### React Example

```jsx
import styles from './styles.module.css';
import '@cat-loader/core/dist/cat-loader.css';

function MyComponent() {
  return (
    <div className={styles.myLoader}>
      <cat-loader></cat-loader>
    </div>
  );
}
```

### Forwarding Custom Properties

If you need to forward tokens to child components:

```css
/* styles.module.css */
.wrapper {
  --cat-color-fur-primary: #ff5733;
}

.wrapper :global(.cat-loader) {
  /* Tokens are inherited from parent */
}
```

---

## CSS-in-JS Integration

### styled-components Example

```javascript
import styled from 'styled-components';
import '@cat-loader/core/dist/tokens.css';

const LoaderWrapper = styled.div`
  /* Override tokens */
  --cat-color-fur-primary: #ff5733;
  --cat-spacing-md: 20px;

  /* Use tokens */
  padding: var(--cat-spacing-md);
  background: var(--cat-color-fur-primary);
`;

function MyComponent() {
  return (
    <LoaderWrapper>
      <cat-loader></cat-loader>
    </LoaderWrapper>
  );
}
```

### Emotion Example

```javascript
import { css } from '@emotion/react';
import '@cat-loader/core/dist/tokens.css';

const loaderStyles = css`
  --cat-color-fur-primary: #ff5733;
  --cat-spacing-md: 20px;
`;

function MyComponent() {
  return (
    <div css={loaderStyles}>
      <cat-loader></cat-loader>
    </div>
  );
}
```

### Theme Provider Pattern

```javascript
import { ThemeProvider } from 'styled-components';
import { applyCatLoaderTheme } from '@cat-loader/core';

const theme = {
  catLoader: {
    color: {
      cat: {
        fur: {
          primary: { $type: 'color', $value: '#FF5733' },
        },
      },
    },
  },
};

// Apply tokens on mount
useEffect(() => {
  applyCatLoaderTheme(theme.catLoader);
}, []);

function App() {
  return (
    <ThemeProvider theme={theme}>
      <cat-loader></cat-loader>
    </ThemeProvider>
  );
}
```

---

## Shadow DOM Usage

Cat Loader supports Shadow DOM for style isolation.

### When to Use Shadow DOM

**Use Shadow DOM when:**

- You have multiple loader instances on the same page
- Host app styles might conflict with loader styles
- You need strict style isolation
- You're building a component library

**Use Light DOM (default) when:**

- Performance is critical (50+ instances)
- You want to override styles easily
- You're using CSS Modules or CSS-in-JS

### Enabling Shadow DOM

```html
<!-- HTML attribute -->
<cat-loader use-shadow-dom></cat-loader>

<!-- Or via JavaScript -->
<script>
  const loader = document.querySelector('cat-loader');
  loader.useShadowDom = true;
</script>
```

### Shadow DOM Benefits

1. **Style Isolation** - Loader styles won't be affected by host app styles
2. **No Style Leaks** - Loader styles won't affect the host document
3. **Encapsulation** - Internal structure is hidden from host CSS

### Shadow DOM Trade-offs

1. **Performance** - ~15% overhead for 50+ instances
2. **Styling** - Cannot use external CSS to style shadow DOM content
3. **Debugging** - Requires browser DevTools Shadow DOM inspection

### Slot Usage

```html
<cat-loader use-shadow-dom>
  <span slot="label">Loading data...</span>
</cat-loader>
```

### Performance Considerations

For pages with many loader instances:

```javascript
// Light DOM (better performance)
const loaders = document.querySelectorAll('cat-loader');
loaders.forEach((loader) => {
  loader.useShadowDom = false; // Default
});

// Shadow DOM (better isolation)
const isolatedLoaders = document.querySelectorAll('.isolated-loader');
isolatedLoaders.forEach((loader) => {
  loader.useShadowDom = true;
});
```

---

## Token Versioning

### Version Strategy

- **Major version (1.0.0):** Breaking changes to token structure
- **Minor version (1.1.0):** New tokens added
- **Patch version (1.0.1):** Token value updates (non-breaking)

### Migration Guide

When tokens are updated:

1. Check `tokens.json` version
2. Review changelog for breaking changes
3. Update your overrides if needed
4. Test theme application

### Token Deprecation

Deprecated tokens will:

- Continue to work for one major version
- Show warnings in development mode
- Be removed in the next major version

---

## Examples

### Complete Theme Override

```javascript
import { applyCatLoaderTheme } from '@cat-loader/core';

const customTheme = {
  color: {
    cat: {
      fur: {
        primary: { $type: 'color', $value: '#FF5733' },
        shadow: { $type: 'color', $value: '#CC0000' },
      },
    },
    collar: {
      base: { $type: 'color', $value: '#FFD700' },
      highlight: { $type: 'color', $value: '#FFE44D' },
    },
  },
  spacing: {
    md: { $type: 'dimension', $value: '16px' },
    lg: { $type: 'dimension', $value: '24px' },
  },
  motion: {
    duration: {
      fast: { $type: 'duration', $value: '300ms' },
    },
  },
};

applyCatLoaderTheme(customTheme);
```

### Framework Integration (React)

```jsx
import { useEffect } from 'react';
import { applyCatLoaderTheme } from '@cat-loader/core';
import '@cat-loader/core/dist/cat-loader.css';

function App() {
  useEffect(() => {
    // Apply theme on mount
    applyCatLoaderTheme({
      color: {
        cat: {
          fur: {
            primary: { $type: 'color', $value: '#FF5733' },
          },
        },
      },
    });
  }, []);

  return <cat-loader label="Loading..."></cat-loader>;
}
```

### Framework Integration (Vue)

```vue
<template>
  <cat-loader :label="loadingText"></cat-loader>
</template>

<script setup>
import { onMounted } from 'vue';
import { applyCatLoaderTheme } from '@cat-loader/core';
import '@cat-loader/core/dist/cat-loader.css';

const loadingText = 'Loading...';

onMounted(() => {
  applyCatLoaderTheme({
    color: {
      cat: {
        fur: {
          primary: { $type: 'color', $value: '#FF5733' },
        },
      },
    },
  });
});
</script>
```

---

## Troubleshooting

### Tokens Not Applying

1. Check that `tokens.css` is imported
2. Verify CSS custom property names match token paths
3. Check browser DevTools for CSS variable values
4. Ensure target element exists

### Validation Errors

```javascript
// Check error message for specific issues
try {
  applyCatLoaderTheme(invalidTokens);
} catch (error) {
  console.error(error.message);
  // Error will list all invalid tokens
}
```

### Shadow DOM Styles Not Working

1. Verify Shadow DOM is enabled: `loader.useShadowDom === true`
2. Check that styles are injected in shadow root
3. Use browser DevTools to inspect shadow DOM
4. Ensure you're not trying to style shadow DOM from outside

---

## Additional Resources

- [W3C Design Tokens Format](https://design-tokens.github.io/community-group/format/)
- [CSS Custom Properties MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [Shadow DOM MDN](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_shadow_DOM)
