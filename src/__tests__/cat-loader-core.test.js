/**
 * Unit tests for CatLoaderCore
 *
 * @module cat-loader-core.test
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { CatLoaderCore } from '../cat-loader-core.js';

describe('CatLoaderCore', () => {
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

  describe('constructor', () => {
    it('should create instance with valid container', () => {
      const core = new CatLoaderCore(container);
      expect(core).toBeTruthy();
      expect(core.container).toBe(container);
    });

    it('should throw error for invalid container', () => {
      expect(() => new CatLoaderCore(null)).toThrow('Container must be an HTMLElement or ShadowRoot');
      expect(() => new CatLoaderCore('invalid')).toThrow('Container must be an HTMLElement or ShadowRoot');
    });

    it('should accept ShadowRoot as container', () => {
      const shadowHost = document.createElement('div');
      const shadowRoot = shadowHost.attachShadow({ mode: 'open' });
      const core = new CatLoaderCore(shadowRoot);
      expect(core).toBeTruthy();
      expect(core.container).toBe(shadowRoot);
    });

    it('should use default config when no options provided', () => {
      const core = new CatLoaderCore(container);
      expect(core.config.size).toBe(120);
      expect(core.config.theme).toBe('auto');
      expect(core.config.animationSpeed).toBe(1.0);
      expect(core.config.label).toBe('');
      expect(core.config.ariaLabel).toBe('Loading');
    });

    it('should merge provided options with defaults', () => {
      const core = new CatLoaderCore(container, {
        size: 160,
        theme: 'dark',
        label: 'Loading data...',
      });
      expect(core.config.size).toBe(160);
      expect(core.config.theme).toBe('dark');
      expect(core.config.animationSpeed).toBe(1.0); // Default
      expect(core.config.label).toBe('Loading data...');
    });

    it('should throw error for invalid size', () => {
      expect(() => new CatLoaderCore(container, { size: -10 })).toThrow('Invalid configuration');
      expect(() => new CatLoaderCore(container, { size: 0 })).toThrow('Invalid configuration');
      expect(() => new CatLoaderCore(container, { size: 'invalid' })).toThrow('Invalid configuration');
    });

    it('should throw error for invalid theme', () => {
      expect(() => new CatLoaderCore(container, { theme: 'invalid' })).toThrow('Invalid configuration');
    });

    it('should throw error for invalid animationSpeed', () => {
      expect(() => new CatLoaderCore(container, { animationSpeed: -1 })).toThrow('Invalid configuration');
      expect(() => new CatLoaderCore(container, { animationSpeed: 0 })).toThrow('Invalid configuration');
    });

    it('should throw error for invalid label type', () => {
      expect(() => new CatLoaderCore(container, { label: 123 })).toThrow('Invalid configuration');
      expect(() => new CatLoaderCore(container, { label: null })).toThrow('Invalid configuration');
    });

    it('should throw error for invalid ariaLabel type', () => {
      expect(() => new CatLoaderCore(container, { ariaLabel: 123 })).toThrow('Invalid configuration');
      expect(() => new CatLoaderCore(container, { ariaLabel: null })).toThrow('Invalid configuration');
    });
  });

  describe('getTheme', () => {
    it('should return light when theme is auto and prefers-color-scheme is light', () => {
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

      const core = new CatLoaderCore(container, { theme: 'auto' });
      expect(core.getTheme()).toBe('light');
    });

    it('should return dark when theme is auto and prefers-color-scheme is dark', () => {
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

      const core = new CatLoaderCore(container, { theme: 'auto' });
      expect(core.getTheme()).toBe('dark');
    });

    it('should return explicit theme when set', () => {
      const core = new CatLoaderCore(container, { theme: 'light' });
      expect(core.getTheme()).toBe('light');

      const core2 = new CatLoaderCore(container, { theme: 'dark' });
      expect(core2.getTheme()).toBe('dark');
    });
  });

  describe('createDOM', () => {
    it('should create DOM structure', () => {
      const core = new CatLoaderCore(container);
      core.createDOM();

      expect(core.wrapper).toBeTruthy();
      expect(core.wrapper.classList.contains('cat-loader')).toBe(true);
      expect(core.wrapper.getAttribute('role')).toBe('status');
      expect(core.wrapper.getAttribute('aria-live')).toBe('polite');
    });

    it('should create SVG element', () => {
      const core = new CatLoaderCore(container);
      core.createDOM();

      const svg = core.wrapper.querySelector('.cat-loader__svg');
      expect(svg).toBeTruthy();
    });

    it('should create visually hidden text for screen readers', () => {
      const core = new CatLoaderCore(container, { label: 'Loading...' });
      core.createDOM();

      const srText = core.wrapper.querySelector('.cat-loader__sr-text');
      expect(srText).toBeTruthy();
      expect(srText.textContent).toBe('Loading...');
    });

    it('should create label element when label provided', () => {
      const core = new CatLoaderCore(container, { label: 'Loading data...' });
      core.createDOM();

      const label = core.wrapper.querySelector('.cat-loader__label');
      expect(label).toBeTruthy();
      expect(label.textContent).toBe('Loading data...');
    });

    it('should not create label element when label is empty', () => {
      const core = new CatLoaderCore(container);
      core.createDOM();

      const label = core.wrapper.querySelector('.cat-loader__label');
      expect(label).toBeNull();
    });

    it('should add theme class', () => {
      const core = new CatLoaderCore(container, { theme: 'dark' });
      core.createDOM();

      expect(core.wrapper.classList.contains('cat-loader--dark')).toBe(true);
    });

    it('should set size on wrapper', () => {
      const core = new CatLoaderCore(container, { size: 160 });
      core.createDOM();

      expect(core.wrapper.style.width).toBe('160px');
      expect(core.wrapper.style.height).toBe('160px');
    });

    it('should not recreate DOM if wrapper already exists', () => {
      const core = new CatLoaderCore(container);
      core.createDOM();
      const firstWrapper = core.wrapper;
      core.createDOM();
      expect(core.wrapper).toBe(firstWrapper);
    });
  });

  describe('setLabel', () => {
    it('should update label text', () => {
      const core = new CatLoaderCore(container);
      core.createDOM();
      core.setLabel('New label');

      const label = core.wrapper.querySelector('.cat-loader__label');
      expect(label).toBeTruthy();
      expect(label.textContent).toBe('New label');
    });

    it('should update screen reader text', () => {
      const core = new CatLoaderCore(container);
      core.createDOM();
      core.setLabel('New label');

      const srText = core.wrapper.querySelector('.cat-loader__sr-text');
      expect(srText.textContent).toBe('New label');
    });

    it('should remove label when set to empty string', () => {
      const core = new CatLoaderCore(container, { label: 'Initial label' });
      core.createDOM();
      core.setLabel('');

      const label = core.wrapper.querySelector('.cat-loader__label');
      expect(label).toBeNull();
    });

    it('should throw error for non-string label', () => {
      const core = new CatLoaderCore(container);
      expect(() => core.setLabel(123)).toThrow('Label must be a string');
    });
  });

  describe('setTheme', () => {
    it('should update theme class', () => {
      const core = new CatLoaderCore(container, { theme: 'light' });
      core.createDOM();
      core.setTheme('dark');

      expect(core.wrapper.classList.contains('cat-loader--dark')).toBe(true);
      expect(core.wrapper.classList.contains('cat-loader--light')).toBe(false);
    });

    it('should throw error for invalid theme', () => {
      const core = new CatLoaderCore(container);
      expect(() => core.setTheme('invalid')).toThrow('Theme must be "auto", "light", or "dark"');
    });
  });

  describe('start', () => {
    it('should append wrapper to container', () => {
      const core = new CatLoaderCore(container);
      core.start();

      expect(container.querySelector('.cat-loader')).toBeTruthy();
      expect(core.isStarted).toBe(true);
    });

    it('should emit start event', () => {
      // Mock matchMedia to return light theme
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

      const core = new CatLoaderCore(container, { theme: 'auto' });
      let eventDetail = null;

      container.addEventListener('cat-loader-start', (e) => {
        eventDetail = e.detail;
      });

      core.start();

      expect(eventDetail).toBeTruthy();
      expect(eventDetail.instanceId).toBeTruthy();
      expect(eventDetail.size).toBe(120);
      expect(['light', 'dark']).toContain(eventDetail.theme);
    });

    it('should not start twice', () => {
      const core = new CatLoaderCore(container);
      core.start();
      const firstWrapper = core.wrapper;
      core.start();

      expect(core.wrapper).toBe(firstWrapper);
    });
  });

  describe('stop', () => {
    it('should remove wrapper from container', () => {
      const core = new CatLoaderCore(container);
      core.start();
      core.stop();

      expect(container.querySelector('.cat-loader')).toBeNull();
      expect(core.isStarted).toBe(false);
    });

    it('should emit stop event with duration', () => {
      const core = new CatLoaderCore(container);
      let eventDetail = null;

      container.addEventListener('cat-loader-stop', (e) => {
        eventDetail = e.detail;
      });

      core.start();
      // Small delay to ensure duration is calculated
      setTimeout(() => {
        core.stop();
        expect(eventDetail).toBeTruthy();
        expect(eventDetail.instanceId).toBeTruthy();
        expect(eventDetail.duration).toBeGreaterThanOrEqual(0);
      }, 10);
    });

    it('should not stop if not started', () => {
      const core = new CatLoaderCore(container);
      expect(() => core.stop()).not.toThrow();
    });
  });

  describe('destroy', () => {
    it('should stop and clean up', () => {
      const core = new CatLoaderCore(container);
      core.start();
      core.destroy();

      expect(container.querySelector('.cat-loader')).toBeNull();
      expect(core.container).toBeNull();
      expect(core.config).toBeNull();
    });
  });

  describe('getState', () => {
    it('should return current state', () => {
      const core = new CatLoaderCore(container, { size: 160, theme: 'dark' });
      const state = core.getState();

      expect(state.isStarted).toBe(false);
      expect(state.config.size).toBe(160);
      expect(state.config.theme).toBe('dark');
      expect(state.instanceId).toBeTruthy();
    });
  });
});
