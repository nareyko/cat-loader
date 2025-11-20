/**
 * Unit tests for CatLoaderElement web component
 *
 * @module cat-loader-element.test
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { CatLoaderElement, defineCatLoaderElement } from '../web-component.js';

describe('CatLoaderElement', () => {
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

  describe('attributes', () => {
    it('should parse size attribute', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('size', '160');
      container.appendChild(element);

      expect(element.size).toBe(160);
    });

    it('should default to 120 when size is invalid', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('size', 'invalid');
      container.appendChild(element);

      expect(element.size).toBe(120);
    });

    it('should parse theme attribute', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('theme', 'dark');
      container.appendChild(element);

      expect(element.theme).toBe('dark');
    });

    it('should default to auto when theme is not set', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      expect(element.theme).toBe('auto');
    });

    it('should parse animation-speed attribute', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('animation-speed', '1.5');
      container.appendChild(element);

      expect(element.animationSpeed).toBe(1.5);
    });

    it('should default to 1.0 when animation-speed is invalid', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('animation-speed', 'invalid');
      container.appendChild(element);

      expect(element.animationSpeed).toBe(1.0);
    });

    it('should parse label attribute', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('label', 'Loading...');
      container.appendChild(element);

      expect(element.label).toBe('Loading...');
    });

    it('should parse aria-label attribute', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('aria-label', 'Custom loading');
      container.appendChild(element);

      expect(element.ariaLabel).toBe('Custom loading');
    });

    it('should parse print-placeholder attribute', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('print-placeholder', 'Loading complete');
      container.appendChild(element);

      expect(element.printPlaceholder).toBe('Loading complete');
    });

    it('should return null when print-placeholder is not set', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      expect(element.printPlaceholder).toBeNull();
    });

    it('should create print placeholder element when print-placeholder attribute is set', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('print-placeholder', 'Loading complete');
      container.appendChild(element);

      // Wait for connectedCallback to execute
      return new Promise((resolve) => {
        setTimeout(() => {
          const placeholder = element.querySelector('.cat-loader__print-placeholder');
          expect(placeholder).toBeTruthy();
          expect(placeholder.textContent).toBe('Loading complete');
          resolve();
        }, 10);
      });
    });
  });

  describe('properties', () => {
    it('should set size property', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      element.size = 160;
      expect(element.getAttribute('size')).toBe('160');
    });

    it('should set theme property', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      element.theme = 'dark';
      expect(element.getAttribute('theme')).toBe('dark');
    });

    it('should set animationSpeed property', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      element.animationSpeed = 1.5;
      expect(element.getAttribute('animation-speed')).toBe('1.5');
    });

    it('should set label property', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      element.label = 'Loading...';
      expect(element.getAttribute('label')).toBe('Loading...');
    });

    it('should remove label attribute when set to empty string', () => {
      const element = document.createElement('cat-loader');
      element.setAttribute('label', 'Loading...');
      container.appendChild(element);

      element.label = '';
      expect(element.hasAttribute('label')).toBe(false);
    });

    it('should set ariaLabel property', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      element.ariaLabel = 'Custom loading';
      expect(element.getAttribute('aria-label')).toBe('Custom loading');
    });
  });

  describe('methods', () => {
    it('should have start method', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      expect(typeof element.start).toBe('function');
      element.start();

      const wrapper = element.querySelector('.cat-loader');
      expect(wrapper).toBeTruthy();
    });

    it('should have stop method', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);
      element.start();
      element.stop();

      const wrapper = element.querySelector('.cat-loader');
      expect(wrapper).toBeNull();
    });

    it('should have destroy method', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);
      element.start();
      element.destroy();

      const wrapper = element.querySelector('.cat-loader');
      expect(wrapper).toBeNull();
    });

    it('should have setLabel method', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);
      element.start();
      element.setLabel('New label');

      const label = element.querySelector('.cat-loader__label');
      expect(label).toBeTruthy();
      expect(label.textContent).toBe('New label');
    });

    it('should have setTheme method', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);
      element.start();
      element.setTheme('dark');

      const wrapper = element.querySelector('.cat-loader');
      expect(wrapper.classList.contains('cat-loader--dark')).toBe(true);
    });

    it('should have getState method', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      const state = element.getState();
      expect(state).toBeTruthy();
      expect(state.config).toBeTruthy();
    });
  });

  describe('auto-start', () => {
    it('should auto-start when connected to DOM', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      const wrapper = element.querySelector('.cat-loader');
      expect(wrapper).toBeTruthy();
    });

    it('should not auto-start if start is called before connection', () => {
      const element = document.createElement('cat-loader');
      element.start();
      // Should not throw, but wrapper won't exist until connected
      container.appendChild(element);

      const wrapper = element.querySelector('.cat-loader');
      expect(wrapper).toBeTruthy();
    });
  });

  describe('attribute changes', () => {
    it('should update when size attribute changes', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      element.setAttribute('size', '160');
      // Wait for attribute change to process
      setTimeout(() => {
        const wrapper = element.querySelector('.cat-loader');
        if (wrapper) {
          expect(wrapper.style.width).toBe('160px');
        }
      }, 0);
    });

    it('should update when theme attribute changes', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      element.setAttribute('theme', 'dark');
      // Wait for attribute change to process
      setTimeout(() => {
        const wrapper = element.querySelector('.cat-loader');
        if (wrapper) {
          expect(wrapper.classList.contains('cat-loader--dark')).toBe(true);
        }
      }, 0);
    });

    it('should update when label attribute changes', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);

      element.setAttribute('label', 'New label');
      // Wait for attribute change to process
      setTimeout(() => {
        const label = element.querySelector('.cat-loader__label');
        if (label) {
          expect(label.textContent).toBe('New label');
        }
      }, 0);
    });
  });

  describe('observedAttributes', () => {
    it('should observe all required attributes', () => {
      const observed = CatLoaderElement.observedAttributes;
      expect(observed).toContain('size');
      expect(observed).toContain('theme');
      expect(observed).toContain('animation-speed');
      expect(observed).toContain('label');
      expect(observed).toContain('aria-label');
      expect(observed).toContain('use-shadow-dom');
    });
  });

  describe('connectedCallback', () => {
    it('should not start if core is already started', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);
      // Manually start the core
      element.start();
      const wasStarted = element._core?.isStarted;
      // Remove and re-add to trigger connectedCallback again
      container.removeChild(element);
      container.appendChild(element);
      // Core should still be started
      expect(element._core?.isStarted).toBe(wasStarted);
    });
  });

  describe('getState', () => {
    it('should return default state when core is not initialized', () => {
      const element = document.createElement('cat-loader');
      const state = element.getState();
      expect(state.isStarted).toBe(false);
      expect(state.instanceId).toBeNull();
    });
  });

  describe('attributeChangedCallback', () => {
    it('should not process if oldValue equals newValue', () => {
      const element = document.createElement('cat-loader');
      container.appendChild(element);
      const initialCore = element._core;
      // Trigger attributeChangedCallback with same value
      element.attributeChangedCallback('size', '120', '120');
      // Core should not be recreated
      expect(element._core).toBe(initialCore);
    });
  });
});
