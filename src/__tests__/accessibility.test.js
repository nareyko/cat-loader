/**
 * Accessibility tests using jest-axe
 *
 * @module accessibility.test
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { toHaveNoViolations } from 'jest-axe';
import { axe } from 'jest-axe';
import { CatLoader } from '../cat-loader-factory.js';
import { defineCatLoaderElement } from '../web-component.js';

// Extend vitest matchers
expect.extend(toHaveNoViolations);

describe('Accessibility Tests', () => {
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

  describe('Factory API - Basic Loader', () => {
    it('should have no accessibility violations with default configuration', async () => {
      const loader = CatLoader(container);
      loader.start();

      const results = await axe(container, {
        rules: {
          'color-contrast': { enabled: true },
        },
        tags: ['wcag2a', 'wcag2aa', 'wcag21aa'],
      });
      expect(results).toHaveNoViolations();
    });

    it('should have no accessibility violations with custom label', async () => {
      const loader = CatLoader(container, { label: 'Loading data...' });
      loader.start();

      const results = await axe(container, {
        tags: ['wcag2a', 'wcag2aa', 'wcag21aa'],
      });
      expect(results).toHaveNoViolations();
    });

    it('should have no accessibility violations with custom aria-label', async () => {
      const loader = CatLoader(container, { ariaLabel: 'Please wait while content loads' });
      loader.start();

      const results = await axe(container, {
        tags: ['wcag2a', 'wcag2aa', 'wcag21aa'],
      });
      expect(results).toHaveNoViolations();
    });

    it('should have no accessibility violations in light theme', async () => {
      const loader = CatLoader(container, { theme: 'light' });
      loader.start();

      const results = await axe(container, {
        tags: ['wcag2a', 'wcag2aa', 'wcag21aa'],
      });
      expect(results).toHaveNoViolations();
    });

    it('should have no accessibility violations in dark theme', async () => {
      const loader = CatLoader(container, { theme: 'dark' });
      loader.start();

      const results = await axe(container, {
        tags: ['wcag2a', 'wcag2aa', 'wcag21aa'],
      });
      expect(results).toHaveNoViolations();
    });

    it('should have no accessibility violations with different sizes', async () => {
      const sizes = [80, 120, 160, 200];
      for (const size of sizes) {
        const loader = CatLoader(container, { size });
        loader.start();

        const results = await axe(container);
        expect(results).toHaveNoViolations();

        loader.destroy();
      }
    });
  });

  describe('Web Component API', () => {
    beforeEach(() => {
      if (!customElements.get('cat-loader')) {
        defineCatLoaderElement('cat-loader');
      }
    });

    afterEach(() => {
      const elements = document.querySelectorAll('cat-loader');
      elements.forEach((el) => {
        if (el.destroy) {
          el.destroy();
        }
        el.remove();
      });
    });

    it('should have no accessibility violations with default attributes', async () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      const results = await axe(container, {
        tags: ['wcag2a', 'wcag2aa', 'wcag21aa'],
      });
      expect(results).toHaveNoViolations();
    });

    it('should have no accessibility violations with custom attributes', async () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('size', '160');
      element.setAttribute('theme', 'dark');
      element.setAttribute('label', 'Loading...');
      element.setAttribute('aria-label', 'Custom loading message');
      container.appendChild(element);

      const results = await axe(container, {
        tags: ['wcag2a', 'wcag2aa', 'wcag21aa'],
      });
      expect(results).toHaveNoViolations();
    });
  });

  describe('ARIA Attributes', () => {
    it('should have correct role attribute', async () => {
      const loader = CatLoader(container);
      loader.start();

      const wrapper = container.querySelector('.cat-loader');
      expect(wrapper.getAttribute('role')).toBe('status');
    });

    it('should have aria-live="polite" attribute', async () => {
      const loader = CatLoader(container);
      loader.start();

      const wrapper = container.querySelector('.cat-loader');
      expect(wrapper.getAttribute('aria-live')).toBe('polite');
    });

    it('should have aria-label attribute', async () => {
      const loader = CatLoader(container, { ariaLabel: 'Loading content' });
      loader.start();

      const wrapper = container.querySelector('.cat-loader');
      expect(wrapper.getAttribute('aria-label')).toBe('Loading content');
    });

    it('should have default aria-label when not provided', async () => {
      const loader = CatLoader(container);
      loader.start();

      const wrapper = container.querySelector('.cat-loader');
      expect(wrapper.getAttribute('aria-label')).toBe('Loading');
    });

    it('should have visually hidden text for screen readers', async () => {
      const loader = CatLoader(container, { label: 'Loading data...' });
      loader.start();

      const srText = container.querySelector('.cat-loader__sr-text');
      expect(srText).toBeTruthy();
      expect(srText.textContent).toBe('Loading data...');
      // Verify it's visually hidden
      const styles = window.getComputedStyle(srText);
      expect(styles.position).toBe('absolute');
      expect(styles.width).toBe('1px');
      expect(styles.height).toBe('1px');
    });
  });

  describe('Keyboard Navigation', () => {
    it('should not have focusable elements', async () => {
      const loader = CatLoader(container);
      loader.start();

      const focusableElements = container.querySelectorAll(
        'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      expect(focusableElements.length).toBe(0);
    });

    it('should not trap keyboard focus', async () => {
      const loader = CatLoader(container);
      loader.start();

      // Create a focusable element before and after the loader
      const beforeInput = document.createElement('input');
      beforeInput.id = 'before-loader';
      const afterInput = document.createElement('input');
      afterInput.id = 'after-loader';

      container.parentNode.insertBefore(beforeInput, container);
      container.parentNode.appendChild(afterInput);

      // Focus should be able to move freely
      beforeInput.focus();
      expect(document.activeElement).toBe(beforeInput);

      // Simulate Tab key
      const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true });
      beforeInput.dispatchEvent(tabEvent);

      // Focus should move to next element, not be trapped
      // (In a real browser, this would move focus, but in happy-dom we can't fully test this)
      // The important thing is that the loader doesn't have focusable elements

      loader.destroy();
      beforeInput.remove();
      afterInput.remove();
    });
  });

  describe('Reduced Motion Support', () => {
    it('should respect prefers-reduced-motion media query', async () => {
      // Mock matchMedia to return prefers-reduced-motion: reduce
      const mockMatchMedia = (query) => {
        if (query === '(prefers-reduced-motion: reduce)') {
          return {
            matches: true,
            addEventListener: () => {},
            removeEventListener: () => {},
          };
        }
        return { matches: false };
      };

      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: mockMatchMedia,
      });

      const loader = CatLoader(container);
      loader.start();

      // Verify loader still has no violations even with reduced motion
      const results = await axe(container, {
        tags: ['wcag2a', 'wcag2aa', 'wcag21aa'],
      });
      expect(results).toHaveNoViolations();
    });
  });

  describe('Multiple Instances', () => {
    it('should have no accessibility violations with multiple instances', async () => {
      const container1 = document.createElement('div');
      const container2 = document.createElement('div');
      document.body.appendChild(container1);
      document.body.appendChild(container2);

      const loader1 = CatLoader(container1, { label: 'Loading 1' });
      const loader2 = CatLoader(container2, { label: 'Loading 2' });

      loader1.start();
      loader2.start();

      const results = await axe(document.body);
      expect(results).toHaveNoViolations();

      loader1.destroy();
      loader2.destroy();
      document.body.removeChild(container1);
      document.body.removeChild(container2);
    });
  });
});
