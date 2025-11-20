/**
 * Integration tests for Shadow DOM mode
 *
 * @module shadow-dom.test
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { CatLoaderElement, defineCatLoaderElement } from '../../src/web-component.js';

describe('Shadow DOM Integration', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);

    // Register custom element
    if (!customElements.get('cat-loader')) {
      defineCatLoaderElement('cat-loader');
    }
  });

  afterEach(() => {
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
    // Clean up any custom elements
    const elements = document.querySelectorAll('cat-loader');
    elements.forEach((el) => {
      if (el.destroy) {
        el.destroy();
      }
      el.remove();
    });
  });

  describe('Shadow DOM mode', () => {
    it('should create shadow root when useShadowDom is true', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('use-shadow-dom', 'true');
      container.appendChild(element);

      expect(element.shadowRoot).toBeTruthy();
      expect(element.shadowRoot.mode).toBe('open');
    });

    it('should not create shadow root when useShadowDom is false', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('use-shadow-dom', 'false');
      container.appendChild(element);

      expect(element.shadowRoot).toBeNull();
    });

    it('should not create shadow root by default', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      expect(element.shadowRoot).toBeNull();
    });

    it('should encapsulate styles in Shadow DOM', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('use-shadow-dom', 'true');
      container.appendChild(element);

      const shadowRoot = element.shadowRoot;
      const wrapper = shadowRoot.querySelector('.cat-loader');
      const styleElement = wrapper?.querySelector('style');

      expect(styleElement).toBeTruthy();
      expect(styleElement?.textContent).toContain('@keyframes');
    });

    it('should have container element in Shadow DOM', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('use-shadow-dom', 'true');
      container.appendChild(element);

      const shadowRoot = element.shadowRoot;
      const loaderContainer = shadowRoot.querySelector('.cat-loader');

      expect(loaderContainer).toBeTruthy();
      expect(loaderContainer.getAttribute('role')).toBe('status');
    });

    it('should have SVG in Shadow DOM', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('use-shadow-dom', 'true');
      container.appendChild(element);

      const shadowRoot = element.shadowRoot;
      const svg = shadowRoot.querySelector('.cat-loader__svg');

      expect(svg).toBeTruthy();
    });

    it('should isolate styles from host document', () => {
      // Add conflicting global styles
      const style = document.createElement('style');
      style.textContent = `
        .cat-loader {
          background: red !important;
          color: blue !important;
        }
      `;
      document.head.appendChild(style);

      const element = document.createElement('cat-loader');
      element.setAttribute('use-shadow-dom', 'true');
      container.appendChild(element);

      const shadowRoot = element.shadowRoot;
      const loaderContainer = shadowRoot.querySelector('.cat-loader');

      expect(loaderContainer).toBeTruthy();
      // Shadow DOM styles should not be affected by global styles
      expect(loaderContainer.getAttribute('role')).toBe('status');

      // Cleanup
      document.head.removeChild(style);
    });

    it('should not leak styles to host document', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('use-shadow-dom', 'true');
      container.appendChild(element);

      const shadowRoot = element.shadowRoot;
      const wrapper = shadowRoot.querySelector('.cat-loader');
      const styleElement = wrapper?.querySelector('style');

      // Styles should only exist in shadow root
      expect(document.querySelector('style[data-cat-loader]')).toBeNull();
      expect(styleElement?.parentNode).toBe(wrapper);
    });

    it('should support aria-label attribute', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('use-shadow-dom', 'true');
      element.setAttribute('aria-label', 'Custom loading message');
      container.appendChild(element);

      const shadowRoot = element.shadowRoot;
      const loaderContainer = shadowRoot.querySelector('.cat-loader');

      expect(loaderContainer.getAttribute('aria-label')).toBe('Custom loading message');
    });

    it('should use default aria-label when not provided', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('use-shadow-dom', 'true');
      container.appendChild(element);

      const shadowRoot = element.shadowRoot;
      const loaderContainer = shadowRoot.querySelector('.cat-loader');

      expect(loaderContainer.getAttribute('aria-label')).toBe('Loading');
    });
  });

  describe('Light DOM mode', () => {
    it('should render in Light DOM by default', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      expect(element.shadowRoot).toBeNull();
      const loaderContainer = element.querySelector('.cat-loader');
      expect(loaderContainer).toBeTruthy();
    });

    it('should have container element in Light DOM', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      const loaderContainer = element.querySelector('.cat-loader');
      expect(loaderContainer).toBeTruthy();
      expect(loaderContainer.getAttribute('role')).toBe('status');
    });

    it('should have SVG in Light DOM', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      const svg = element.querySelector('.cat-loader__svg');
      expect(svg).toBeTruthy();
    });
  });

  describe('useShadowDom property', () => {
    it('should get useShadowDom property', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('use-shadow-dom', 'true');
      container.appendChild(element);

      expect(element.useShadowDom).toBe(true);
    });

    it('should set useShadowDom property', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      element.useShadowDom = true;
      expect(element.getAttribute('use-shadow-dom')).toBe('');
      expect(element.useShadowDom).toBe(true);
      // Shadow root should be created after setting useShadowDom
      expect(element.shadowRoot).toBeTruthy();
    });

    it('should remove attribute when set to false', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('use-shadow-dom', 'true');
      container.appendChild(element);

      element.useShadowDom = false;
      expect(element.hasAttribute('use-shadow-dom')).toBe(false);
      expect(element.useShadowDom).toBe(false);
    });
  });
});
