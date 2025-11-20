/**
 * Cat Loader Web Component
 *
 * Custom element implementation with optional Shadow DOM support
 *
 * @module web-component
 */

// Note: tokens.css should be loaded via <link> tag in HTML, not imported here
// This allows the demo to work without a build step
import { CatLoaderCore } from './cat-loader-core.js';

/**
 * CatLoaderElement - Web component for the cat loader
 *
 * @class CatLoaderElement
 * @extends HTMLElement
 */
export class CatLoaderElement extends HTMLElement {
  constructor() {
    super();

    this._core = null;
    this._useShadowDom = false;
  }

  /**
   * Gets the useShadowDom attribute value
   * @returns {boolean}
   */
  _getUseShadowDom() {
    return this.hasAttribute('use-shadow-dom') && this.getAttribute('use-shadow-dom') !== 'false';
  }

  /**
   * Gets configuration from attributes
   * @returns {Object} Configuration object
   */
  _getConfigFromAttributes() {
    return {
      size: this._parseSize(),
      theme: this.getAttribute('theme') || 'auto',
      animationSpeed: this._parseAnimationSpeed(),
      label: this.getAttribute('label') || '',
      ariaLabel: this.getAttribute('aria-label') || 'Loading',
      printPlaceholder: this.getAttribute('print-placeholder') || null,
    };
  }

  /**
   * Parses size attribute
   * @returns {number} Size in pixels
   */
  _parseSize() {
    const sizeAttr = this.getAttribute('size');
    if (!sizeAttr) return 120;
    const size = parseInt(sizeAttr, 10);
    return isNaN(size) || size <= 0 ? 120 : size;
  }

  /**
   * Parses animation-speed attribute
   * @returns {number} Animation speed multiplier
   */
  _parseAnimationSpeed() {
    const speedAttr = this.getAttribute('animation-speed');
    if (!speedAttr) return 1.0;
    const speed = parseFloat(speedAttr);
    return isNaN(speed) || speed <= 0 ? 1.0 : speed;
  }

  /**
   * Gets the container element (shadow root or light DOM)
   * @returns {HTMLElement} Container element
   */
  _getContainer() {
    if (this._getUseShadowDom()) {
      if (!this.shadowRoot) {
        this.attachShadow({ mode: 'open' });
      }
      return this.shadowRoot;
    }
    return this;
  }

  /**
   * Initializes the core instance
   */
  _initCore() {
    if (this._core) {
      return; // Already initialized
    }

    const container = this._getContainer();
    const config = this._getConfigFromAttributes();
    this._core = new CatLoaderCore(container, config);

    // Auto-start if connected
    if (this.isConnected) {
      this._core.start();
    }
  }

  /**
   * Connected callback - called when element is added to DOM
   */
  connectedCallback() {
    this._useShadowDom = this._getUseShadowDom();
    this._initCore();
    if (this._core && !this._core.isStarted) {
      this._core.start();
    }
  }

  /**
   * Disconnected callback - called when element is removed from DOM
   */
  disconnectedCallback() {
    if (this._core) {
      this._core.stop();
    }
  }

  /**
   * Gets the useShadowDom attribute
   * @returns {boolean}
   */
  get useShadowDom() {
    return this._getUseShadowDom();
  }

  /**
   * Sets the useShadowDom attribute
   * @param {boolean} value
   */
  set useShadowDom(value) {
    const newValue = Boolean(value);
    const currentValue = this._getUseShadowDom();

    if (newValue === currentValue) {
      return; // No change needed
    }

    if (newValue) {
      this.setAttribute('use-shadow-dom', '');
    } else {
      this.removeAttribute('use-shadow-dom');
    }

    // Re-initialize core with new container
    if (this._core) {
      const wasStarted = this._core.isStarted;
      this._core.destroy();
      this._core = null;
      this._useShadowDom = newValue;
      this._initCore();
      if (wasStarted && this.isConnected) {
        this._core.start();
      }
    }
  }

  /**
   * Gets the size attribute
   * @returns {number}
   */
  get size() {
    return this._parseSize();
  }

  /**
   * Sets the size attribute
   * @param {number} value
   */
  set size(value) {
    this.setAttribute('size', String(value));
  }

  /**
   * Gets the theme attribute
   * @returns {string}
   */
  get theme() {
    return this.getAttribute('theme') || 'auto';
  }

  /**
   * Sets the theme attribute
   * @param {string} value
   */
  set theme(value) {
    this.setAttribute('theme', value);
  }

  /**
   * Gets the animation-speed attribute
   * @returns {number}
   */
  get animationSpeed() {
    return this._parseAnimationSpeed();
  }

  /**
   * Sets the animation-speed attribute
   * @param {number} value
   */
  set animationSpeed(value) {
    this.setAttribute('animation-speed', String(value));
  }

  /**
   * Gets the label attribute
   * @returns {string}
   */
  get label() {
    return this.getAttribute('label') || '';
  }

  /**
   * Sets the label attribute
   * @param {string} value
   */
  set label(value) {
    if (value) {
      this.setAttribute('label', value);
    } else {
      this.removeAttribute('label');
    }
  }

  /**
   * Gets the aria-label attribute
   * @returns {string}
   */
  get ariaLabel() {
    return this.getAttribute('aria-label') || 'Loading';
  }

  /**
   * Sets the aria-label attribute
   * @param {string} value
   */
  set ariaLabel(value) {
    this.setAttribute('aria-label', value);
  }

  /**
   * Gets the print-placeholder attribute
   * @returns {string|null}
   */
  get printPlaceholder() {
    return this.getAttribute('print-placeholder');
  }

  /**
   * Sets the print-placeholder attribute
   * @param {string|null} value
   */
  set printPlaceholder(value) {
    if (value) {
      this.setAttribute('print-placeholder', value);
    } else {
      this.removeAttribute('print-placeholder');
    }
  }

  /**
   * Starts the loader
   */
  start() {
    this._initCore();
    if (this._core) {
      this._core.start();
    }
  }

  /**
   * Stops the loader
   */
  stop() {
    if (this._core) {
      this._core.stop();
    }
  }

  /**
   * Destroys the loader instance
   */
  destroy() {
    if (this._core) {
      this._core.destroy();
      this._core = null;
    }
  }

  /**
   * Sets the label text
   * @param {string} label - Label text
   */
  setLabel(label) {
    if (this._core) {
      this._core.setLabel(label);
    }
    this.label = label;
  }

  /**
   * Sets the theme
   * @param {string} theme - Theme: 'auto', 'light', or 'dark'
   */
  setTheme(theme) {
    if (this._core) {
      this._core.setTheme(theme);
    }
    this.theme = theme;
  }

  /**
   * Gets the current state
   * @returns {Object} Current state
   */
  getState() {
    if (this._core) {
      return this._core.getState();
    }
    return {
      isStarted: false,
      config: this._getConfigFromAttributes(),
      theme: this._getConfigFromAttributes().theme === 'auto' ? 'light' : this._getConfigFromAttributes().theme,
      instanceId: null,
    };
  }

  /**
   * Observed attributes
   */
  static get observedAttributes() {
    return ['size', 'theme', 'animation-speed', 'label', 'aria-label', 'print-placeholder', 'use-shadow-dom'];
  }

  /**
   * Called when observed attributes change
   */
  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) {
      return; // No change
    }

    // If core is initialized, update it
    if (this._core) {
      if (
        name === 'size' ||
        name === 'animation-speed' ||
        name === 'theme' ||
        name === 'label' ||
        name === 'aria-label' ||
        name === 'print-placeholder'
      ) {
        // Re-initialize core with new config
        const wasStarted = this._core.isStarted;
        this._core.destroy();
        this._core = null;
        this._initCore();
        if (wasStarted && this.isConnected) {
          this._core.start();
        }
      } else if (name === 'use-shadow-dom') {
        // Handle shadow DOM toggle
        this.useShadowDom = this._getUseShadowDom();
      }
    }
  }
}

/**
 * Registers the custom element
 * @param {string} tagName - Custom tag name (default: 'cat-loader')
 */
export function defineCatLoaderElement(tagName = 'cat-loader') {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, CatLoaderElement);
  }
}

// Auto-register if in browser environment
if (typeof window !== 'undefined' && window.customElements) {
  defineCatLoaderElement();
}
