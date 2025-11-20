/**
 * Cat Loader Core Module
 *
 * Shared business logic for both factory and web component APIs
 *
 * @module cat-loader-core
 */

import { getCurrentTheme } from './theme.js';

/**
 * Default configuration options
 */
const DEFAULT_CONFIG = {
  size: 120,
  theme: 'auto',
  animationSpeed: 1.0,
  label: '',
  ariaLabel: 'Loading',
};

/**
 * Validates configuration options
 * @param {Object} config - Configuration object
 * @returns {{valid: boolean, errors: Array<string>}} Validation result
 */
function validateConfig(config) {
  const errors = [];

  if (config.size !== undefined) {
    if (typeof config.size !== 'number' || config.size <= 0) {
      errors.push('size must be a positive number');
    }
  }

  if (config.theme !== undefined) {
    if (!['auto', 'light', 'dark'].includes(config.theme)) {
      errors.push('theme must be "auto", "light", or "dark"');
    }
  }

  if (config.animationSpeed !== undefined) {
    if (typeof config.animationSpeed !== 'number' || config.animationSpeed <= 0) {
      errors.push('animationSpeed must be a positive number');
    }
  }

  if (config.label !== undefined && typeof config.label !== 'string') {
    errors.push('label must be a string');
  }

  if (config.ariaLabel !== undefined && typeof config.ariaLabel !== 'string') {
    errors.push('ariaLabel must be a string');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Creates the cat SVG structure
 * @param {number} size - Size of the loader
 * @returns {string} SVG markup
 */
function createCatSVG(size) {
  const viewBox = '0 0 120 120';

  return `
    <svg class="cat-loader__svg" viewBox="${viewBox}" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <filter id="halo-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Halo -->
      <circle class="cat-loader__halo" cx="60" cy="40" r="35" fill="var(--cat-color-halo-glow, #FFD700)" opacity="0.6" filter="url(#halo-glow)"/>
      
      <!-- Cat Body -->
      <g class="cat-loader__body">
        <!-- Head -->
        <circle cx="60" cy="40" r="25" fill="var(--cat-color-cat-fur-primary, #F4A460)"/>
        <!-- Ears -->
        <path d="M 45 25 L 50 15 L 55 25 Z" fill="var(--cat-color-cat-fur-primary, #F4A460)"/>
        <path d="M 65 25 L 70 15 L 75 25 Z" fill="var(--cat-color-cat-fur-primary, #F4A460)"/>
        <!-- Inner ears -->
        <path d="M 47 22 L 50 17 L 53 22 Z" fill="var(--cat-color-cat-fur-shadow, #D2691E)"/>
        <path d="M 67 22 L 70 17 L 73 22 Z" fill="var(--cat-color-cat-fur-shadow, #D2691E)"/>
        <!-- Eyes -->
        <circle cx="55" cy="38" r="3" fill="#000"/>
        <circle cx="65" cy="38" r="3" fill="#000"/>
        <!-- Nose -->
        <path d="M 58 42 L 60 45 L 62 42 Z" fill="#FF69B4"/>
        <!-- Mouth -->
        <path d="M 60 45 Q 55 48 50 46" stroke="#000" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <path d="M 60 45 Q 65 48 70 46" stroke="#000" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <!-- Body -->
        <ellipse cx="60" cy="70" rx="20" ry="18" fill="var(--cat-color-cat-fur-primary, #F4A460)"/>
        <!-- Tail -->
        <path d="M 80 70 Q 90 60 95 50 Q 90 55 85 60" stroke="var(--cat-color-cat-fur-primary, #F4A460)" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Front paws -->
        <ellipse cx="50" cy="85" rx="6" ry="8" fill="var(--cat-color-cat-fur-primary, #F4A460)"/>
        <ellipse cx="70" cy="85" rx="6" ry="8" fill="var(--cat-color-cat-fur-primary, #F4A460)"/>
      </g>
      
      <!-- Hind Paw (animated) -->
      <g class="cat-loader__paw" transform-origin="60 90">
        <ellipse cx="60" cy="90" rx="8" ry="10" fill="var(--cat-color-cat-fur-primary, #F4A460)"/>
        <circle cx="57" cy="92" r="2" fill="var(--cat-color-cat-fur-shadow, #D2691E)"/>
        <circle cx="60" cy="94" r="2" fill="var(--cat-color-cat-fur-shadow, #D2691E)"/>
        <circle cx="63" cy="92" r="2" fill="var(--cat-color-cat-fur-shadow, #D2691E)"/>
      </g>
    </svg>
  `;
}

/**
 * Creates animation CSS
 * @param {number} animationSpeed - Animation speed multiplier
 * @returns {string} CSS string
 */
function createAnimationCSS(animationSpeed) {
  const baseDuration = 1200; // Base duration in ms
  const duration = baseDuration / animationSpeed;

  return `
    @keyframes paw-scratch {
      0%, 100% {
        transform: rotate(0deg) translateY(0);
      }
      25% {
        transform: rotate(15deg) translateY(-5px);
      }
      50% {
        transform: rotate(0deg) translateY(-8px);
      }
      75% {
        transform: rotate(-15deg) translateY(-5px);
      }
    }
    
    @keyframes halo-pulse {
      0%, 100% {
        opacity: 0.4;
        transform: scale(1);
      }
      50% {
        opacity: 0.8;
        transform: scale(1.1);
      }
    }
    
    @keyframes body-bob {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-2px);
      }
    }
    
    .cat-loader__paw {
      animation: paw-scratch ${duration}ms var(--cat-motion-easing-elastic, cubic-bezier(0.34, 1.56, 0.64, 1)) infinite;
    }
    
    .cat-loader__halo {
      animation: halo-pulse ${duration * 1.5}ms var(--cat-motion-easing-easeInOut, cubic-bezier(0.4, 0, 0.2, 1)) infinite;
    }
    
    .cat-loader__body {
      animation: body-bob ${duration * 2}ms var(--cat-motion-easing-easeInOut, cubic-bezier(0.4, 0, 0.2, 1)) infinite;
    }
    
    @media (prefers-reduced-motion: reduce) {
      .cat-loader__paw {
        animation-duration: ${duration * 3}ms;
      }
      .cat-loader__halo {
        animation-duration: ${duration * 4}ms;
        opacity: 0.5;
      }
      .cat-loader__body {
        animation: none;
      }
    }
    
    @media print {
      .cat-loader {
        display: none !important;
      }
    }
    
    @media (prefers-contrast: more) {
      .cat-loader__paw,
      .cat-loader__body circle,
      .cat-loader__body ellipse,
      .cat-loader__body path {
        stroke: currentColor;
        stroke-width: 2;
      }
    }
    
    @media (prefers-reduced-transparency: reduce) {
      .cat-loader__halo {
        opacity: 0.8 !important;
        filter: none !important;
      }
    }
  `;
}

/**
 * CatLoaderCore - Core implementation class
 */
export class CatLoaderCore {
  /**
   * Creates a new CatLoaderCore instance
   * @param {HTMLElement|ShadowRoot} container - Container element or shadow root
   * @param {Object} options - Configuration options
   */
  constructor(container, options = {}) {
    if (!container || (!(container instanceof HTMLElement) && !(container instanceof ShadowRoot))) {
      throw new Error('Container must be an HTMLElement or ShadowRoot');
    }

    this.container = container;
    this.config = { ...DEFAULT_CONFIG, ...options };

    // Validate configuration
    const validation = validateConfig(this.config);
    if (!validation.valid) {
      throw new Error(`Invalid configuration: ${validation.errors.join(', ')}`);
    }

    this.wrapper = null;
    this.styleElement = null;
    this.isStarted = false;
    this.startTime = null;
    this.instanceId = `cat-loader-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Gets the current theme
   * @returns {string} 'light' or 'dark'
   */
  getTheme() {
    if (this.config.theme === 'auto') {
      return getCurrentTheme();
    }
    return this.config.theme;
  }

  /**
   * Creates the DOM structure
   */
  createDOM() {
    if (this.wrapper) {
      return; // Already created
    }

    // Create wrapper
    this.wrapper = document.createElement('div');
    this.wrapper.className = 'cat-loader';
    this.wrapper.setAttribute('role', 'status');
    this.wrapper.setAttribute('aria-live', 'polite');
    this.wrapper.setAttribute('aria-label', this.config.ariaLabel);
    this.wrapper.style.width = `${this.config.size}px`;
    this.wrapper.style.height = `${this.config.size}px`;

    // Add theme class
    const theme = this.getTheme();
    this.wrapper.classList.add(`cat-loader--${theme}`);

    // Create visually hidden text for screen readers
    const srText = document.createElement('span');
    srText.className = 'cat-loader__sr-text';
    srText.style.cssText =
      'position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border-width: 0;';
    srText.textContent = this.config.label || this.config.ariaLabel;
    this.wrapper.appendChild(srText);

    // Create SVG
    const svgContainer = document.createElement('div');
    svgContainer.className = 'cat-loader__svg-container';
    svgContainer.innerHTML = createCatSVG(this.config.size);
    this.wrapper.appendChild(svgContainer);

    // Create label if provided
    if (this.config.label) {
      const label = document.createElement('div');
      label.className = 'cat-loader__label';
      label.textContent = this.config.label;
      this.wrapper.appendChild(label);
    }

    // Create style element for animations
    this.styleElement = document.createElement('style');
    this.styleElement.textContent = createAnimationCSS(this.config.animationSpeed);
    this.wrapper.appendChild(this.styleElement);
  }

  /**
   * Updates the label
   * @param {string} label - New label text
   */
  setLabel(label) {
    if (typeof label !== 'string') {
      throw new Error('Label must be a string');
    }

    this.config.label = label;

    if (this.wrapper) {
      const srText = this.wrapper.querySelector('.cat-loader__sr-text');
      if (srText) {
        srText.textContent = label || this.config.ariaLabel;
      }

      const labelEl = this.wrapper.querySelector('.cat-loader__label');
      if (label) {
        if (labelEl) {
          labelEl.textContent = label;
        } else {
          const newLabel = document.createElement('div');
          newLabel.className = 'cat-loader__label';
          newLabel.textContent = label;
          this.wrapper.appendChild(newLabel);
        }
      } else if (labelEl) {
        labelEl.remove();
      }
    }
  }

  /**
   * Sets the theme
   * @param {string} theme - Theme ('auto', 'light', or 'dark')
   */
  setTheme(theme) {
    if (!['auto', 'light', 'dark'].includes(theme)) {
      throw new Error('Theme must be "auto", "light", or "dark"');
    }

    this.config.theme = theme;

    if (this.wrapper) {
      // Remove existing theme classes
      this.wrapper.classList.remove('cat-loader--light', 'cat-loader--dark');
      // Add new theme class
      const currentTheme = this.getTheme();
      this.wrapper.classList.add(`cat-loader--${currentTheme}`);
    }
  }

  /**
   * Starts the loader
   */
  start() {
    if (this.isStarted) {
      return; // Already started
    }

    this.createDOM();
    this.container.appendChild(this.wrapper);
    this.isStarted = true;
    this.startTime = Date.now();

    // Emit start event
    this.emitEvent('cat-loader-start', {
      instanceId: this.instanceId,
      timestamp: this.startTime,
      size: this.config.size,
      theme: this.getTheme(),
    });
  }

  /**
   * Stops the loader
   */
  stop() {
    if (!this.isStarted) {
      return; // Not started
    }

    const duration = this.startTime ? Date.now() - this.startTime : 0;

    if (this.wrapper && this.wrapper.parentNode) {
      this.wrapper.parentNode.removeChild(this.wrapper);
    }

    this.wrapper = null;
    this.styleElement = null;
    this.isStarted = false;

    // Emit stop event
    this.emitEvent('cat-loader-stop', {
      instanceId: this.instanceId,
      timestamp: Date.now(),
      duration,
    });
  }

  /**
   * Destroys the loader instance
   */
  destroy() {
    this.stop();
    this.container = null;
    this.config = null;
  }

  /**
   * Emits a custom event
   * @param {string} eventName - Event name
   * @param {Object} detail - Event detail
   */
  emitEvent(eventName, detail) {
    if (!this.container) return;

    const event = new CustomEvent(eventName, {
      detail,
      bubbles: true,
      cancelable: true,
    });

    this.container.dispatchEvent(event);
  }

  /**
   * Gets the current state
   * @returns {Object} Current state
   */
  getState() {
    return {
      isStarted: this.isStarted,
      config: { ...this.config },
      theme: this.getTheme(),
      instanceId: this.instanceId,
    };
  }
}
