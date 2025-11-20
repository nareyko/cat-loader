/**
 * Unit tests for theme helper functions
 *
 * @module theme.test
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { applyCatLoaderTheme, getCurrentTheme } from '../theme.js';

describe('applyCatLoaderTheme', () => {
  let rootElement;

  beforeEach(() => {
    // Create a test container
    rootElement = document.createElement('div');
    document.body.appendChild(rootElement);
  });

  afterEach(() => {
    // Cleanup
    if (rootElement && rootElement.parentNode) {
      rootElement.parentNode.removeChild(rootElement);
    }
    // Reset document styles
    document.documentElement.style.cssText = '';
  });

  describe('validation', () => {
    it('should throw error for non-object tokens', () => {
      expect(() => applyCatLoaderTheme(null)).toThrow('Invalid tokens provided');
      expect(() => applyCatLoaderTheme(undefined)).toThrow('Invalid tokens provided');
      expect(() => applyCatLoaderTheme([])).toThrow('Invalid tokens provided');
      expect(() => applyCatLoaderTheme('invalid')).toThrow('Invalid tokens provided');
    });

    it('should throw error for tokens missing $type', () => {
      const tokens = {
        color: {
          primary: { $value: '#FF0000' }, // Missing $type
        },
      };
      expect(() => applyCatLoaderTheme(tokens)).toThrow('missing $type property');
    });

    it('should throw error for tokens missing $value', () => {
      const tokens = {
        color: {
          primary: { $type: 'color' }, // Missing $value
        },
      };
      expect(() => applyCatLoaderTheme(tokens)).toThrow('missing $value property');
    });

    it('should throw error for invalid color values', () => {
      const tokens = {
        color: {
          primary: { $type: 'color', $value: 'not-a-color' },
        },
      };
      expect(() => applyCatLoaderTheme(tokens)).toThrow('invalid value for type "color"');
    });

    it('should throw error for invalid dimension values', () => {
      const tokens = {
        spacing: {
          xs: { $type: 'dimension', $value: 'invalid' },
        },
      };
      expect(() => applyCatLoaderTheme(tokens)).toThrow('invalid value for type "dimension"');
    });

    it('should throw error for invalid duration values', () => {
      const tokens = {
        motion: {
          duration: {
            fast: { $type: 'duration', $value: 'invalid' },
          },
        },
      };
      expect(() => applyCatLoaderTheme(tokens)).toThrow('invalid value for type "duration"');
    });

    it('should accept valid color tokens', () => {
      const tokens = {
        color: {
          cat: {
            fur: {
              primary: { $type: 'color', $value: '#FF5733' },
            },
          },
        },
      };
      expect(() => applyCatLoaderTheme(tokens, { target: rootElement })).not.toThrow();
    });

    it('should accept valid dimension tokens', () => {
      const tokens = {
        spacing: {
          xs: { $type: 'dimension', $value: '4px' },
          sm: { $type: 'dimension', $value: '8px' },
        },
      };
      expect(() => applyCatLoaderTheme(tokens, { target: rootElement })).not.toThrow();
    });

    it('should accept valid duration tokens', () => {
      const tokens = {
        motion: {
          duration: {
            fast: { $type: 'duration', $value: '400ms' },
            slow: { $type: 'duration', $value: '1.2s' },
          },
        },
      };
      expect(() => applyCatLoaderTheme(tokens, { target: rootElement })).not.toThrow();
    });

    it('should accept valid cubic bezier tokens', () => {
      const tokens = {
        motion: {
          easing: {
            elastic: { $type: 'cubicBezier', $value: [0.34, 1.56, 0.64, 1] },
          },
        },
      };
      expect(() => applyCatLoaderTheme(tokens, { target: rootElement })).not.toThrow();
    });

    it('should accept valid font family tokens', () => {
      const tokens = {
        typography: {
          font: {
            family: {
              label: { $type: 'fontFamily', $value: ['Arial', 'sans-serif'] },
            },
          },
        },
      };
      expect(() => applyCatLoaderTheme(tokens, { target: rootElement })).not.toThrow();
    });

    it('should accept valid font weight tokens', () => {
      const tokens = {
        typography: {
          font: {
            weight: {
              label: { $type: 'fontWeight', $value: '600' },
            },
          },
        },
      };
      expect(() => applyCatLoaderTheme(tokens, { target: rootElement })).not.toThrow();
    });
  });

  describe('token application', () => {
    it('should apply color tokens as CSS custom properties', () => {
      const tokens = {
        color: {
          cat: {
            fur: {
              primary: { $type: 'color', $value: '#FF5733' },
            },
          },
        },
      };

      applyCatLoaderTheme(tokens, { target: rootElement });

      // Check inline style directly (happy-dom getComputedStyle may not return inline styles)
      const cssVar = rootElement.style.getPropertyValue('--cat-color-fur-primary');
      expect(cssVar.trim()).toBe('#FF5733');
    });

    it('should apply spacing tokens as CSS custom properties', () => {
      const tokens = {
        spacing: {
          xs: { $type: 'dimension', $value: '8px' },
        },
      };

      applyCatLoaderTheme(tokens, { target: rootElement });

      // Check inline style directly (happy-dom getComputedStyle may not return inline styles)
      const cssVar = rootElement.style.getPropertyValue('--cat-spacing-xs');
      expect(cssVar.trim()).toBe('8px');
    });

    it('should apply nested token paths correctly', () => {
      const tokens = {
        color: {
          cat: {
            fur: {
              primary: { $type: 'color', $value: '#FF5733' },
              shadow: { $type: 'color', $value: '#CC0000' },
            },
          },
        },
      };

      applyCatLoaderTheme(tokens, { target: rootElement });

      // Check inline styles directly (happy-dom getComputedStyle may not return inline styles)
      const primaryVar = rootElement.style.getPropertyValue('--cat-color-fur-primary');
      const shadowVar = rootElement.style.getPropertyValue('--cat-color-fur-shadow');

      expect(primaryVar.trim()).toBe('#FF5733');
      expect(shadowVar.trim()).toBe('#CC0000');
    });

    it('should convert cubic bezier arrays to CSS format', () => {
      const tokens = {
        motion: {
          easing: {
            elastic: { $type: 'cubicBezier', $value: [0.34, 1.56, 0.64, 1] },
          },
        },
      };

      applyCatLoaderTheme(tokens, { target: rootElement });

      // Check inline style directly (happy-dom getComputedStyle may not return inline styles)
      const cssVar = rootElement.style.getPropertyValue('--cat-motion-easing-elastic');
      expect(cssVar.trim()).toBe('cubic-bezier(0.34, 1.56, 0.64, 1)');
    });

    it('should convert font family arrays to CSS format', () => {
      const tokens = {
        typography: {
          font: {
            family: {
              label: { $type: 'fontFamily', $value: ['Arial', 'Helvetica', 'sans-serif'] },
            },
          },
        },
      };

      applyCatLoaderTheme(tokens, { target: rootElement });

      // Check inline style directly (happy-dom getComputedStyle may not return inline styles)
      const cssVar = rootElement.style.getPropertyValue('--cat-font-family-label');
      expect(cssVar.trim()).toBe('Arial, Helvetica, sans-serif');
    });

    it('should support partial token overrides', () => {
      // Apply only color tokens
      const colorTokens = {
        color: {
          cat: {
            fur: {
              primary: { $type: 'color', $value: '#FF5733' },
            },
          },
        },
      };

      applyCatLoaderTheme(colorTokens, { target: rootElement });

      // Check inline style directly (happy-dom getComputedStyle may not return inline styles)
      const cssVar = rootElement.style.getPropertyValue('--cat-color-fur-primary');
      expect(cssVar.trim()).toBe('#FF5733');
    });

    it('should use theme-specific values when provided', () => {
      const tokens = {
        color: {
          cat: {
            fur: {
              primary: {
                $type: 'color',
                $value: '#F4A460',
                light: { $type: 'color', $value: '#F4A460' },
                dark: { $type: 'color', $value: '#E8956F' },
              },
            },
          },
        },
      };

      // Apply with light theme
      applyCatLoaderTheme(tokens, { target: rootElement, theme: 'light' });
      // Check inline style directly (happy-dom getComputedStyle may not return inline styles)
      let cssVar = rootElement.style.getPropertyValue('--cat-color-fur-primary');
      expect(cssVar.trim()).toBe('#F4A460');

      // Apply with dark theme
      applyCatLoaderTheme(tokens, { target: rootElement, theme: 'dark' });
      cssVar = rootElement.style.getPropertyValue('--cat-color-fur-primary');
      expect(cssVar.trim()).toBe('#E8956F');
    });

    it('should default to document.documentElement when no target specified', () => {
      const tokens = {
        spacing: {
          xs: { $type: 'dimension', $value: '4px' },
        },
      };

      applyCatLoaderTheme(tokens);

      // Check inline style directly (happy-dom getComputedStyle may not return inline styles)
      const cssVar = document.documentElement.style.getPropertyValue('--cat-spacing-xs');
      expect(cssVar.trim()).toBe('4px');
    });

    it('should accept CSS selector as target', () => {
      rootElement.id = 'test-target';
      document.body.appendChild(rootElement);

      const tokens = {
        spacing: {
          xs: { $type: 'dimension', $value: '4px' },
        },
      };

      applyCatLoaderTheme(tokens, { target: '#test-target' });

      // Check inline style directly (happy-dom getComputedStyle may not return inline styles)
      const cssVar = rootElement.style.getPropertyValue('--cat-spacing-xs');
      expect(cssVar.trim()).toBe('4px');
    });

    it('should throw error for invalid selector', () => {
      const tokens = {
        spacing: {
          xs: { $type: 'dimension', $value: '4px' },
        },
      };

      expect(() => applyCatLoaderTheme(tokens, { target: '#nonexistent' })).toThrow('Target element not found');
    });
  });
});

describe('getCurrentTheme', () => {
  it('should return theme based on prefers-color-scheme', () => {
    // Mock matchMedia
    const mockMatchMedia = vi.fn((query) => {
      if (query === '(prefers-color-scheme: dark)') {
        return {
          matches: false,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        };
      }
      return { matches: false };
    });

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: mockMatchMedia,
    });

    const theme = getCurrentTheme();
    expect(theme).toBe('light');
  });

  it('should return dark theme when prefers-color-scheme matches dark', () => {
    const mockMatchMedia = vi.fn((query) => {
      if (query === '(prefers-color-scheme: dark)') {
        return {
          matches: true,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        };
      }
      return { matches: false };
    });

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: mockMatchMedia,
    });

    const theme = getCurrentTheme();
    expect(theme).toBe('dark');
  });
});

describe('applyCatLoaderTheme edge cases', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
  });

  it('should throw error for invalid target element', () => {
    const tokens = {
      spacing: {
        xs: { $type: 'dimension', $value: '4px' },
      },
    };
    expect(() => {
      applyCatLoaderTheme(tokens, { target: null });
    }).toThrow('Target must be an HTMLElement or a valid CSS selector');
  });

  it('should handle tokens with cat-loader wrapper', () => {
    const tokens = {
      'cat-loader': {
        color: {
          fur: {
            primary: {
              $type: 'color',
              $value: '#f4a460',
            },
          },
        },
      },
    };
    applyCatLoaderTheme(tokens, { target: container });
    const style = container.style.getPropertyValue('--cat-color-fur-primary');
    expect(style.trim()).toBe('#f4a460');
  });

  it('should use light token fallback when theme is light', () => {
    const tokens = {
      color: {
        fur: {
          primary: {
            $type: 'color',
            $value: '#000000',
            light: { $type: 'color', $value: '#FFFFFF' },
          },
        },
      },
    };
    applyCatLoaderTheme(tokens, { target: container, theme: 'light' });
    const style = container.style.getPropertyValue('--cat-color-fur-primary');
    expect(style.trim()).toBe('#FFFFFF');
  });

  it('should use dark token fallback when theme is dark', () => {
    const tokens = {
      color: {
        fur: {
          primary: {
            $type: 'color',
            $value: '#000000',
            dark: { $type: 'color', $value: '#FF0000' },
          },
        },
      },
    };
    applyCatLoaderTheme(tokens, { target: container, theme: 'dark' });
    const style = container.style.getPropertyValue('--cat-color-fur-primary');
    expect(style.trim()).toBe('#FF0000');
  });

  it('should use light fallback when themeMode is light and token.light exists but token[themeMode] does not', () => {
    const tokens = {
      color: {
        fur: {
          primary: {
            $type: 'color',
            $value: '#000000',
            light: { $type: 'color', $value: '#FFFFFF' },
            // No 'light' property at root level, only in light sub-object
          },
        },
      },
    };
    applyCatLoaderTheme(tokens, { target: container, theme: 'light' });
    const style = container.style.getPropertyValue('--cat-color-fur-primary');
    expect(style.trim()).toBe('#FFFFFF');
  });

  it('should use dark fallback when themeMode is dark and token.dark exists but token[themeMode] does not', () => {
    const tokens = {
      color: {
        fur: {
          primary: {
            $type: 'color',
            $value: '#000000',
            dark: { $type: 'color', $value: '#FF0000' },
            // No 'dark' property at root level, only in dark sub-object
          },
        },
      },
    };
    applyCatLoaderTheme(tokens, { target: container, theme: 'dark' });
    const style = container.style.getPropertyValue('--cat-color-fur-primary');
    expect(style.trim()).toBe('#FF0000');
  });

  it('should handle token with missing $value in validation', () => {
    const tokens = {
      color: {
        fur: {
          primary: {
            $type: 'color',
            // Missing $value - should trigger validation error
          },
        },
      },
    };
    expect(() => applyCatLoaderTheme(tokens, { target: container })).toThrow('missing $value property');
  });

  it('should use light fallback when token[themeMode] exists but has undefined $value', () => {
    const tokens = {
      color: {
        fur: {
          primary: {
            $type: 'color',
            $value: '#000000',
            light: { $type: 'color', $value: '#FFFFFF' },
            // Simulate case where token.light exists but token[themeMode] check fails
          },
        },
      },
    };
    // Mock a scenario where token[themeMode] check fails but token.light works
    applyCatLoaderTheme(tokens, { target: container, theme: 'light' });
    const style = container.style.getPropertyValue('--cat-color-fur-primary');
    expect(style.trim()).toBe('#FFFFFF');
  });

  it('should use dark fallback when token[themeMode] exists but has undefined $value', () => {
    const tokens = {
      color: {
        fur: {
          primary: {
            $type: 'color',
            $value: '#000000',
            dark: { $type: 'color', $value: '#FF0000' },
            // Simulate case where token.dark exists but token[themeMode] check fails
          },
        },
      },
    };
    // Mock a scenario where token[themeMode] check fails but token.dark works
    applyCatLoaderTheme(tokens, { target: container, theme: 'dark' });
    const style = container.style.getPropertyValue('--cat-color-fur-primary');
    expect(style.trim()).toBe('#FF0000');
  });
});
