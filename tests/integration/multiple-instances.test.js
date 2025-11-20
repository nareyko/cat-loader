/**
 * Integration tests for multiple loader instances
 *
 * @module multiple-instances.test
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { CatLoader } from '../../src/cat-loader-factory.js';
import { CatLoaderElement, defineCatLoaderElement } from '../../src/web-component.js';

describe('Multiple Instances', () => {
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

  describe('factory function instances', () => {
    it('should support multiple factory instances on same page', () => {
      const container1 = document.createElement('div');
      const container2 = document.createElement('div');
      document.body.appendChild(container1);
      document.body.appendChild(container2);

      const loader1 = CatLoader(container1, { size: 120, theme: 'light' });
      const loader2 = CatLoader(container2, { size: 160, theme: 'dark' });

      loader1.start();
      loader2.start();

      const wrapper1 = container1.querySelector('.cat-loader');
      const wrapper2 = container2.querySelector('.cat-loader');

      expect(wrapper1).toBeTruthy();
      expect(wrapper2).toBeTruthy();
      expect(wrapper1.style.width).toBe('120px');
      expect(wrapper2.style.width).toBe('160px');

      loader1.destroy();
      loader2.destroy();
      document.body.removeChild(container1);
      document.body.removeChild(container2);
    });

    it('should have isolated state between instances', () => {
      const container1 = document.createElement('div');
      const container2 = document.createElement('div');
      document.body.appendChild(container1);
      document.body.appendChild(container2);

      const loader1 = CatLoader(container1, { label: 'Loading 1' });
      const loader2 = CatLoader(container2, { label: 'Loading 2' });

      loader1.start();
      loader2.start();

      const label1 = container1.querySelector('.cat-loader__label');
      const label2 = container2.querySelector('.cat-loader__label');

      expect(label1.textContent).toBe('Loading 1');
      expect(label2.textContent).toBe('Loading 2');

      loader1.setLabel('Updated 1');
      expect(label1.textContent).toBe('Updated 1');
      expect(label2.textContent).toBe('Loading 2');

      loader1.destroy();
      loader2.destroy();
      document.body.removeChild(container1);
      document.body.removeChild(container2);
    });

    it('should handle theme changes independently', () => {
      const container1 = document.createElement('div');
      const container2 = document.createElement('div');
      document.body.appendChild(container1);
      document.body.appendChild(container2);

      const loader1 = CatLoader(container1, { theme: 'light' });
      const loader2 = CatLoader(container2, { theme: 'dark' });

      loader1.start();
      loader2.start();

      const wrapper1 = container1.querySelector('.cat-loader');
      const wrapper2 = container2.querySelector('.cat-loader');

      expect(wrapper1.classList.contains('cat-loader--light')).toBe(true);
      expect(wrapper2.classList.contains('cat-loader--dark')).toBe(true);

      loader1.setTheme('dark');
      expect(wrapper1.classList.contains('cat-loader--dark')).toBe(true);
      expect(wrapper2.classList.contains('cat-loader--dark')).toBe(true);

      loader1.destroy();
      loader2.destroy();
      document.body.removeChild(container1);
      document.body.removeChild(container2);
    });
  });

  describe('web component instances', () => {
    it('should support multiple web component instances', () => {
      const element1 = document.createElement('cat-loader');
      element1.setAttribute('size', '120');
      element1.setAttribute('theme', 'light');

      const element2 = document.createElement('cat-loader');
      element2.setAttribute('size', '160');
      element2.setAttribute('theme', 'dark');

      container.appendChild(element1);
      container.appendChild(element2);

      const wrapper1 = element1.querySelector('.cat-loader');
      const wrapper2 = element2.querySelector('.cat-loader');

      expect(wrapper1).toBeTruthy();
      expect(wrapper2).toBeTruthy();
    });

    it('should have isolated state between web component instances', () => {
      const element1 = document.createElement('cat-loader');
      element1.setAttribute('label', 'Loading 1');

      const element2 = document.createElement('cat-loader');
      element2.setAttribute('label', 'Loading 2');

      container.appendChild(element1);
      container.appendChild(element2);

      const label1 = element1.querySelector('.cat-loader__label');
      const label2 = element2.querySelector('.cat-loader__label');

      expect(label1.textContent).toBe('Loading 1');
      expect(label2.textContent).toBe('Loading 2');

      element1.setLabel('Updated 1');
      expect(label1.textContent).toBe('Updated 1');
      expect(label2.textContent).toBe('Loading 2');
    });
  });

  describe('mixed instances', () => {
    it('should support factory and web component on same page', () => {
      const factoryContainer = document.createElement('div');
      document.body.appendChild(factoryContainer);

      const loader = CatLoader(factoryContainer, { size: 120 });
      loader.start();

      const element = document.createElement('cat-loader');
      element.setAttribute('size', '160');
      container.appendChild(element);

      const factoryWrapper = factoryContainer.querySelector('.cat-loader');
      const webComponentWrapper = element.querySelector('.cat-loader');

      expect(factoryWrapper).toBeTruthy();
      expect(webComponentWrapper).toBeTruthy();
      expect(factoryWrapper.style.width).toBe('120px');
      expect(webComponentWrapper.style.width).toBe('160px');

      loader.destroy();
      document.body.removeChild(factoryContainer);
    });

    it('should handle independent lifecycle', () => {
      const container1 = document.createElement('div');
      const container2 = document.createElement('div');
      document.body.appendChild(container1);
      document.body.appendChild(container2);

      const loader1 = CatLoader(container1);
      const loader2 = CatLoader(container2);

      loader1.start();
      loader2.start();

      expect(container1.querySelector('.cat-loader')).toBeTruthy();
      expect(container2.querySelector('.cat-loader')).toBeTruthy();

      loader1.stop();
      expect(container1.querySelector('.cat-loader')).toBeNull();
      expect(container2.querySelector('.cat-loader')).toBeTruthy();

      loader2.destroy();
      expect(container2.querySelector('.cat-loader')).toBeNull();

      document.body.removeChild(container1);
      document.body.removeChild(container2);
    });
  });
});

