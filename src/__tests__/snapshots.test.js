/**
 * Snapshot tests for CatLoader markup
 *
 * @module snapshots.test
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { CatLoader } from '../cat-loader-factory.js';
import { defineCatLoaderElement } from '../web-component.js';

/**
 * Normalizes dynamic instance IDs in HTML for consistent snapshots
 * @param {string} html - HTML string to normalize
 * @returns {string} Normalized HTML with consistent instance IDs
 */
function normalizeInstanceIds(html) {
  // Replace all instance IDs with a consistent placeholder
  // Pattern: cat-loader-{timestamp}-{random}
  return html.replace(/cat-loader-\d+-[a-z0-9]+/g, 'cat-loader-0000000000000-testid');
}

describe('Snapshot Tests', () => {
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

  describe('Factory API - Size Variations', () => {
    it('should match snapshot for size 80', () => {
      const loader = CatLoader(container, { size: 80 });
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot for size 120 (default)', () => {
      const loader = CatLoader(container);
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot for size 160', () => {
      const loader = CatLoader(container, { size: 160 });
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot for size 200', () => {
      const loader = CatLoader(container, { size: 200 });
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });
  });

  describe('Factory API - Theme Variations', () => {
    it('should match snapshot for light theme', () => {
      const loader = CatLoader(container, { theme: 'light' });
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot for dark theme', () => {
      const loader = CatLoader(container, { theme: 'dark' });
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot for auto theme', () => {
      const loader = CatLoader(container, { theme: 'auto' });
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });
  });

  describe('Factory API - Label Variations', () => {
    it('should match snapshot without label', () => {
      const loader = CatLoader(container);
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot with label', () => {
      const loader = CatLoader(container, { label: 'Loading data...' });
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot with custom aria-label', () => {
      const loader = CatLoader(container, { ariaLabel: 'Please wait' });
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot with both label and aria-label', () => {
      const loader = CatLoader(container, {
        label: 'Loading...',
        ariaLabel: 'Please wait while content loads',
      });
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });
  });

  describe('Factory API - Combined Configurations', () => {
    it('should match snapshot for light theme with label and size 160', () => {
      const loader = CatLoader(container, {
        size: 160,
        theme: 'light',
        label: 'Processing...',
      });
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot for dark theme with label and size 200', () => {
      const loader = CatLoader(container, {
        size: 200,
        theme: 'dark',
        label: 'Loading content...',
      });
      loader.start();
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });
  });

  describe('Web Component API - Snapshots', () => {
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

    it('should match snapshot for web component with default attributes', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot for web component with size attribute', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('size', '160');
      container.appendChild(element);
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot for web component with theme attribute', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('theme', 'dark');
      container.appendChild(element);
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot for web component with label attribute', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('label', 'Loading...');
      container.appendChild(element);
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });

    it('should match snapshot for web component with all attributes', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('size', '200');
      element.setAttribute('theme', 'light');
      element.setAttribute('label', 'Processing data...');
      element.setAttribute('aria-label', 'Custom loading message');
      container.appendChild(element);
      expect(normalizeInstanceIds(container.innerHTML)).toMatchSnapshot();
    });
  });

  describe('SVG Structure Snapshots', () => {
    it('should match snapshot for SVG structure', () => {
      const loader = CatLoader(container);
      loader.start();
      const svg = container.querySelector('.cat-loader__svg');
      expect(svg?.outerHTML || '').toMatchSnapshot();
    });

    it('should match snapshot for SVG structure with different size', () => {
      const loader = CatLoader(container, { size: 200 });
      loader.start();
      const svg = container.querySelector('.cat-loader__svg');
      expect(svg?.outerHTML || '').toMatchSnapshot();
    });
  });
});
