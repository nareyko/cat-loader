/**
 * Unit tests for CatLoader factory function
 *
 * @module cat-loader-factory.test
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { CatLoader } from '../cat-loader-factory.js';

describe('CatLoader factory', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    container.id = 'test-container';
    document.body.appendChild(container);
  });

  afterEach(() => {
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
  });

  describe('container resolution', () => {
    it('should accept HTMLElement as container', () => {
      const loader = CatLoader(container);
      expect(loader).toBeTruthy();
    });

    it('should accept CSS selector as container', () => {
      const loader = CatLoader('#test-container');
      expect(loader).toBeTruthy();
    });

    it('should throw error for invalid selector', () => {
      expect(() => CatLoader('#nonexistent')).toThrow('Container not found');
    });

    it('should return null for invalid selector in silent mode', () => {
      const loader = CatLoader('#nonexistent', { silent: true });
      expect(loader).toBeNull();
    });

    it('should throw error for invalid container type', () => {
      expect(() => CatLoader(null)).toThrow('Container must be an HTMLElement or a valid CSS selector string');
      expect(() => CatLoader(123)).toThrow('Container must be an HTMLElement or a valid CSS selector string');
    });

    it('should return null for invalid container type in silent mode', () => {
      const loader = CatLoader(null, { silent: true });
      expect(loader).toBeNull();
    });
  });

  describe('API methods', () => {
    it('should return API object with methods', () => {
      const loader = CatLoader(container);
      expect(typeof loader.start).toBe('function');
      expect(typeof loader.stop).toBe('function');
      expect(typeof loader.destroy).toBe('function');
      expect(typeof loader.setLabel).toBe('function');
      expect(typeof loader.setTheme).toBe('function');
      expect(typeof loader.getState).toBe('function');
    });

    it('should start loader', () => {
      const loader = CatLoader(container);
      loader.start();

      expect(container.querySelector('.cat-loader')).toBeTruthy();
    });

    it('should stop loader', () => {
      const loader = CatLoader(container);
      loader.start();
      loader.stop();

      expect(container.querySelector('.cat-loader')).toBeNull();
    });

    it('should destroy loader', () => {
      const loader = CatLoader(container);
      loader.start();
      loader.destroy();

      expect(container.querySelector('.cat-loader')).toBeNull();
    });

    it('should set label', () => {
      const loader = CatLoader(container);
      loader.start();
      loader.setLabel('Loading data...');

      const label = container.querySelector('.cat-loader__label');
      expect(label).toBeTruthy();
      expect(label.textContent).toBe('Loading data...');
    });

    it('should set theme', () => {
      const loader = CatLoader(container, { theme: 'light' });
      loader.start();
      loader.setTheme('dark');

      const wrapper = container.querySelector('.cat-loader');
      expect(wrapper.classList.contains('cat-loader--dark')).toBe(true);
    });

    it('should get state', () => {
      const loader = CatLoader(container, { size: 160 });
      const state = loader.getState();

      expect(state.config.size).toBe(160);
      expect(state.isStarted).toBe(false);
    });

    it('should have on method for event subscription', () => {
      const loader = CatLoader(container);
      expect(typeof loader.on).toBe('function');
    });

    it('should have off method for event unsubscription', () => {
      const loader = CatLoader(container);
      expect(typeof loader.off).toBe('function');
    });

    it('should subscribe to events with on()', () => {
      const loader = CatLoader(container);
      const callback = vi.fn();
      loader.on('cat-loader-start', callback);
      loader.start();

      expect(callback).toHaveBeenCalled();
    });

    it('should unsubscribe from events with off()', () => {
      const loader = CatLoader(container);
      const callback = vi.fn();
      loader.on('cat-loader-start', callback);
      loader.off('cat-loader-start', callback);
      loader.start();

      expect(callback).not.toHaveBeenCalled();
    });
  });

  describe('options', () => {
    it('should accept size option', () => {
      const loader = CatLoader(container, { size: 160 });
      loader.start();

      const wrapper = container.querySelector('.cat-loader');
      expect(wrapper.style.width).toBe('160px');
    });

    it('should accept theme option', () => {
      const loader = CatLoader(container, { theme: 'dark' });
      loader.start();

      const wrapper = container.querySelector('.cat-loader');
      expect(wrapper.classList.contains('cat-loader--dark')).toBe(true);
    });

    it('should accept label option', () => {
      const loader = CatLoader(container, { label: 'Loading...' });
      loader.start();

      const label = container.querySelector('.cat-loader__label');
      expect(label.textContent).toBe('Loading...');
    });

    it('should accept ariaLabel option', () => {
      const loader = CatLoader(container, { ariaLabel: 'Custom loading message' });
      loader.start();

      const wrapper = container.querySelector('.cat-loader');
      expect(wrapper.getAttribute('aria-label')).toBe('Custom loading message');
    });
  });

  describe('multiple instances', () => {
    it('should support multiple instances', () => {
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
      document.body.removeChild(container1);
      document.body.removeChild(container2);
    });
  });

  describe('duplicate mount detection', () => {
    it('should detect and reuse existing instance on duplicate mount', () => {
      const loader1 = CatLoader(container);
      loader1.start();

      const loader2 = CatLoader(container);
      expect(loader2).toBe(loader1);

      // Should only have one loader in DOM
      const loaders = container.querySelectorAll('.cat-loader');
      expect(loaders.length).toBe(1);
    });

    it('should allow new instance after destroy', () => {
      const loader1 = CatLoader(container);
      loader1.start();
      loader1.destroy();

      const loader2 = CatLoader(container);
      expect(loader2).not.toBe(loader1);
      loader2.start();
      expect(container.querySelector('.cat-loader')).toBeTruthy();
    });
  });

  describe('onEvent callback', () => {
    it('should call onEvent callback when configured', () => {
      const onEventSpy = vi.fn();
      const loader = CatLoader(container, { onEvent: onEventSpy });
      loader.start();

      expect(onEventSpy).toHaveBeenCalledWith(
        'cat-loader-start',
        expect.objectContaining({
          instanceId: expect.any(String),
        })
      );
    });
  });
});
