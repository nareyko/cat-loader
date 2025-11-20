/**
 * Cat Loader Web Component
 *
 * Custom element implementation with optional Shadow DOM support
 *
 * @module web-component
 */

import './tokens.css';

/**
 * CatLoaderElement - Web component for the cat loader
 *
 * @class CatLoaderElement
 * @extends HTMLElement
 */
export class CatLoaderElement extends HTMLElement {
  constructor() {
    super();

    this._shadowRoot = null;
    this._container = null;
  }

  /**
   * Gets the useShadowDom attribute value
   * @returns {boolean}
   */
  _getUseShadowDom() {
    return this.hasAttribute('use-shadow-dom') && this.getAttribute('use-shadow-dom') !== 'false';
  }

  /**
   * Connected callback - called when element is added to DOM
   */
  connectedCallback() {
    if (this._getUseShadowDom()) {
      this._attachShadow();
    } else {
      this._attachLightDom();
    }
  }

  /**
   * Disconnected callback - called when element is removed from DOM
   */
  disconnectedCallback() {
    // Cleanup if needed
  }

  /**
   * Attaches Shadow DOM and injects styles
   */
  _attachShadow() {
    // Check if shadow root already exists
    if (this.shadowRoot) {
      this._shadowRoot = this.shadowRoot;
      // If container doesn't exist, create shadow content
      if (!this._container || !this._shadowRoot.contains(this._container)) {
        this._createShadowContent();
      }
      return; // Already attached
    }

    this._shadowRoot = this.attachShadow({ mode: 'open' });
    this._createShadowContent();
  }

  /**
   * Creates shadow DOM content (styles and container)
   */
  _createShadowContent() {
    if (!this._shadowRoot) return;

    // Clear existing content
    while (this._shadowRoot.firstChild) {
      this._shadowRoot.removeChild(this._shadowRoot.firstChild);
    }

    // Create style element with tokens and component styles
    const style = document.createElement('style');
    style.textContent = this._getStyles();

    // Create container
    this._container = document.createElement('div');
    this._container.className = 'cat-loader';
    this._container.setAttribute('role', 'status');
    const ariaLabel = this.getAttribute('aria-label') || 'Loading';
    this._container.setAttribute('aria-label', ariaLabel);

    // Create slot for label
    const labelSlot = document.createElement('slot');
    labelSlot.name = 'label';

    this._container.appendChild(labelSlot);

    this._shadowRoot.appendChild(style);
    this._shadowRoot.appendChild(this._container);
  }

  /**
   * Attaches to Light DOM (default mode)
   */
  _attachLightDom() {
    // Create container
    this._container = document.createElement('div');
    this._container.className = 'cat-loader';
    this._container.setAttribute('role', 'status');
    const ariaLabel = this.getAttribute('aria-label') || 'Loading';
    this._container.setAttribute('aria-label', ariaLabel);

    // Create slot for label (using template for light DOM)
    const labelSlot = document.createElement('slot');
    labelSlot.name = 'label';

    this._container.appendChild(labelSlot);

    this.appendChild(this._container);
  }

  /**
   * Gets CSS styles for Shadow DOM
   *
   * Note: CSS custom properties cascade into Shadow DOM, so tokens set on the host
   * element (via applyCatLoaderTheme or CSS) are available here. Default token
   * values are defined in tokens.css on :root.
   *
   * @returns {string} CSS string
   */
  _getStyles() {
    return `
      :host {
        display: inline-block;
      }
      
      .cat-loader {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--cat-spacing-md, 12px);
        font-family: var(--cat-font-family-label, sans-serif);
        color: var(--cat-color-label-text, #333333);
      }
      
      ::slotted([slot="label"]) {
        font-size: var(--cat-font-size-label, 14px);
        font-weight: var(--cat-font-weight-label, 400);
        line-height: var(--cat-line-height-label, 1.5);
        color: var(--cat-color-label-text, #333333);
      }
    `;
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

    // Re-render if already connected
    if (this.isConnected) {
      if (newValue) {
        // Switching to shadow DOM
        if (this.shadowRoot) {
          // Shadow root already exists - just update content
          this._shadowRoot = this.shadowRoot;
          this._createShadowContent();
        } else {
          // Remove light DOM container if it exists
          if (this._container && this._container.parentNode === this) {
            this.removeChild(this._container);
            this._container = null;
          }
          // Attach shadow DOM
          this._attachShadow();
        }
      } else {
        // Switching to light DOM
        // Clear shadow root content (can't remove shadow root, but we can clear it)
        if (this.shadowRoot) {
          while (this.shadowRoot.firstChild) {
            this.shadowRoot.removeChild(this.shadowRoot.firstChild);
          }
          this._shadowRoot = null;
        }
        // Remove existing container if any
        if (this._container && this._container.parentNode) {
          this._container.parentNode.removeChild(this._container);
        }
        this._container = null;
        // Attach light DOM
        this._attachLightDom();
      }
    }
  }

  /**
   * Attribute changed callback
   */
  static get observedAttributes() {
    return ['use-shadow-dom', 'aria-label'];
  }

  /**
   * Called when observed attributes change
   */
  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'use-shadow-dom' && this.isConnected) {
      // Re-render if already connected
      if (this._shadowRoot) {
        this._shadowRoot = null;
      }
      if (this._container && this._container.parentNode) {
        this._container.parentNode.removeChild(this._container);
      }
      this._container = null;
      this.connectedCallback();
    } else if (name === 'aria-label' && this._container) {
      this._container.setAttribute('aria-label', newValue || 'Loading');
    }
  }

  /**
   * Gets the shadow root (if Shadow DOM is enabled)
   * @returns {ShadowRoot|null}
   */
  get shadowRoot() {
    return this._shadowRoot;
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
