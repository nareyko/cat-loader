/**
 * Cat Loader Factory Function
 *
 * Programmatic API for creating loader instances
 *
 * @module cat-loader-factory
 */

import { CatLoaderCore } from './cat-loader-core.js';

/**
 * Resolves container element from selector or element
 * @param {HTMLElement|string} container - Container element or selector
 * @returns {HTMLElement} Container element
 * @throws {Error} If container is invalid or not found
 */
function resolveContainer(container) {
  if (container instanceof HTMLElement) {
    return container;
  }

  if (typeof container === 'string') {
    const element = document.querySelector(container);
    if (!element) {
      throw new Error(`Container not found: ${container}`);
    }
    return element;
  }

  throw new Error('Container must be an HTMLElement or a valid CSS selector string');
}

/**
 * CatLoader factory function
 *
 * Creates a new loader instance with the specified container and options
 *
 * @param {HTMLElement|string} container - Container element or CSS selector
 * @param {Object} options - Configuration options
 * @param {number} [options.size=120] - Size in pixels
 * @param {string} [options.theme='auto'] - Theme: 'auto', 'light', or 'dark'
 * @param {number} [options.animationSpeed=1.0] - Animation speed multiplier
 * @param {string} [options.label=''] - Label text displayed below loader
 * @param {string} [options.ariaLabel='Loading'] - Accessibility label
 * @returns {Object} Loader instance API
 *
 * @example
 * const loader = CatLoader('#my-container', { size: 120, theme: 'auto' });
 * loader.start();
 */
export function CatLoader(container, options = {}) {
  const containerElement = resolveContainer(container);
  const core = new CatLoaderCore(containerElement, options);

  // Return API object
  return {
    /**
     * Starts the loader
     */
    start() {
      core.start();
    },

    /**
     * Stops the loader
     */
    stop() {
      core.stop();
    },

    /**
     * Destroys the loader instance
     */
    destroy() {
      core.destroy();
    },

    /**
     * Sets the label text
     * @param {string} label - Label text
     */
    setLabel(label) {
      core.setLabel(label);
    },

    /**
     * Sets the theme
     * @param {string} theme - Theme: 'auto', 'light', or 'dark'
     */
    setTheme(theme) {
      core.setTheme(theme);
    },

    /**
     * Gets the current state
     * @returns {Object} Current state
     */
    getState() {
      return core.getState();
    },
  };
}
