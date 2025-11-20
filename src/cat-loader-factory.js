/**
 * Cat Loader Factory Function
 *
 * Programmatic API for creating loader instances
 *
 * @module cat-loader-factory
 */

import { CatLoaderCore } from './cat-loader-core.js';

// Track loader instances per container to detect duplicates
const containerInstances = new WeakMap();

/**
 * Resolves container element from selector or element
 * @param {HTMLElement|string} container - Container element or selector
 * @param {Object} options - Options including silent mode
 * @returns {HTMLElement|null} Container element or null if not found and silent
 * @throws {Error} If container is invalid or not found (unless silent: true)
 */
function resolveContainer(container, options = {}) {
  if (container instanceof HTMLElement) {
    return container;
  }

  if (typeof container === 'string') {
    const element = document.querySelector(container);
    if (!element) {
      const error = new Error(`Container not found: ${container}`);
      if (options.silent) {
        console.warn('[CatLoader]', error.message);
        return null;
      }
      throw error;
    }
    return element;
  }

  const error = new Error('Container must be an HTMLElement or a valid CSS selector string');
  if (options.silent) {
    console.warn('[CatLoader]', error.message);
    return null;
  }
  throw error;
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
 * @param {Function} [options.onEvent] - Callback function for events
 * @param {boolean} [options.silent=false] - If true, suppress console warnings
 * @param {number|null} [options.timeout=null] - Timeout in milliseconds (null = no timeout)
 * @param {boolean} [options.enablePerformanceObserver=false] - Enable Performance Observer integration
 * @returns {Object} Loader instance API or null if container not found and silent
 *
 * @example
 * const loader = CatLoader('#my-container', { size: 120, theme: 'auto' });
 * loader.start();
 */
export function CatLoader(container, options = {}) {
  const containerElement = resolveContainer(container, options);

  // Return null if container not found and silent mode
  if (!containerElement) {
    return null;
  }

  // Check for duplicate mount
  const existingInstance = containerInstances.get(containerElement);
  if (existingInstance && existingInstance._core && existingInstance._core.isStarted) {
    if (!options.silent) {
      console.warn('[CatLoader] Duplicate mount detected on container. Reusing existing instance.');
    }
    return existingInstance;
  }

  const core = new CatLoaderCore(containerElement, options);

  // Return API object
  const api = {
    _core: core, // Internal reference for duplicate detection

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
      // Remove from container instances tracking
      if (containerInstances.get(containerElement) === api) {
        containerInstances.delete(containerElement);
      }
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

    /**
     * Subscribes to an event
     * @param {string} eventName - Event name
     * @param {Function} callback - Callback function
     */
    on(eventName, callback) {
      core.on(eventName, callback);
    },

    /**
     * Unsubscribes from an event
     * @param {string} eventName - Event name
     * @param {Function} callback - Callback function to remove (optional)
     */
    off(eventName, callback) {
      core.off(eventName, callback);
    },
  };

  // Track instance for duplicate detection
  containerInstances.set(containerElement, api);

  return api;
}
