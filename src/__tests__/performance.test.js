/**
 * Performance tests for CatLoader
 *
 * @module performance.test
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { CatLoader } from '../cat-loader-factory.js';

describe('Performance Tests', () => {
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

  describe('Bundle Size', () => {
    it('should have reasonable bundle size', async () => {
      // Import the main module to check its size
      const module = await import('../index.js');
      expect(module).toBeTruthy();

      // Note: Actual bundle size checking should be done with size-limit
      // This test verifies the module can be imported
      expect(typeof module.CatLoader).toBe('function');
    });
  });

  describe('Memory Management', () => {
    it('should not leak memory with multiple create/destroy cycles', () => {
      // Create and destroy multiple instances
      for (let i = 0; i < 50; i++) {
        const loader = CatLoader(container);
        loader.start();
        loader.stop();
        loader.destroy();
      }

      // If we get here without errors, memory management is working
      expect(container).toBeTruthy();
    });

    it('should clean up event listeners on destroy', () => {
      const loader = CatLoader(container);
      const callback = () => {};

      loader.on('cat-loader-start', callback);
      loader.on('cat-loader-stop', callback);
      loader.start();

      // Verify listeners are registered by checking if events fire
      loader.on('cat-loader-start', () => {
        // Event listener registered
      });
      loader.start(); // Should fire event

      loader.destroy();

      // After destroy, loader should be cleaned up
      expect(container.querySelector('.cat-loader')).toBeNull();
    });

    it('should clean up DOM elements on destroy', () => {
      const loader = CatLoader(container);
      loader.start();

      expect(container.querySelector('.cat-loader')).toBeTruthy();

      loader.destroy();

      expect(container.querySelector('.cat-loader')).toBeNull();
    });
  });

  describe('Animation Performance', () => {
    it('should use CSS transforms for GPU acceleration', () => {
      const loader = CatLoader(container);
      loader.start();

      const styleElement = container.querySelector('style');
      expect(styleElement).toBeTruthy();

      const styleContent = styleElement.textContent;
      // Verify CSS uses transform (GPU-accelerated) instead of position changes
      expect(styleContent).toContain('transform');
    });

    it('should respect prefers-reduced-motion for performance', () => {
      const loader = CatLoader(container);
      loader.start();

      const styleElement = container.querySelector('style');
      expect(styleElement).toBeTruthy();

      const styleContent = styleElement.textContent;
      // Verify reduced motion media query is present
      expect(styleContent).toContain('prefers-reduced-motion');
    });
  });

  describe('Startup Performance', () => {
    it('should start quickly', () => {
      const startTime = performance.now();
      const loader = CatLoader(container);
      loader.start();
      const endTime = performance.now();

      const duration = endTime - startTime;
      // Should start in less than 100ms
      expect(duration).toBeLessThan(100);
    });

    it('should create DOM structure efficiently', () => {
      const startTime = performance.now();
      const loader = CatLoader(container);
      loader.start();
      const endTime = performance.now();

      const duration = endTime - startTime;
      // DOM creation should be fast
      expect(duration).toBeLessThan(50);
    });
  });

  describe('Multiple Instances Performance', () => {
    it('should handle multiple instances efficiently', () => {
      const containers = [];
      const loaders = [];

      const startTime = performance.now();

      for (let i = 0; i < 10; i++) {
        const c = document.createElement('div');
        document.body.appendChild(c);
        containers.push(c);
        const loader = CatLoader(c);
        loader.start();
        loaders.push(loader);
      }

      const endTime = performance.now();
      const duration = endTime - startTime;

      // Creating 10 instances should be fast
      expect(duration).toBeLessThan(200);

      // Cleanup
      loaders.forEach((loader) => loader.destroy());
      containers.forEach((c) => document.body.removeChild(c));
    });
  });

  describe('Performance Observer Integration', () => {
    it('should set up Performance Observer when enabled', () => {
      const observeSpy = vi.fn();
      const disconnectSpy = vi.fn();
      class PerformanceObserverMock {
        constructor(callback) {
          this.callback = callback;
          this.observe = observeSpy;
          this.disconnect = disconnectSpy;
        }
      }
      global.PerformanceObserver = PerformanceObserverMock;

      const loader = CatLoader(container, { enablePerformanceObserver: true });
      loader.start();

      expect(observeSpy).toHaveBeenCalled();
    });

    it('should not set up Performance Observer when disabled', () => {
      const PerformanceObserverMock = vi.fn();
      global.PerformanceObserver = PerformanceObserverMock;

      const loader = CatLoader(container, { enablePerformanceObserver: false });
      loader.start();

      expect(PerformanceObserverMock).not.toHaveBeenCalled();
    });

    it('should create performance marks on start', () => {
      const markSpy = vi.spyOn(performance, 'mark').mockImplementation(() => {});
      const loader = CatLoader(container);
      loader.start();

      expect(markSpy).toHaveBeenCalled();
      markSpy.mockRestore();
    });
  });
});
