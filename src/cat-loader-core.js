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
  onEvent: null,
  silent: false,
  timeout: null, // Timeout in milliseconds (null = no timeout)
  enablePerformanceObserver: false, // Enable Performance Observer integration
  printPlaceholder: null, // Optional text to show in print mode (null = no placeholder)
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

  if (config.onEvent !== undefined && typeof config.onEvent !== 'function' && config.onEvent !== null) {
    errors.push('onEvent must be a function or null');
  }

  if (config.silent !== undefined && typeof config.silent !== 'boolean') {
    errors.push('silent must be a boolean');
  }

  if (config.timeout !== undefined && config.timeout !== null) {
    if (typeof config.timeout !== 'number' || config.timeout <= 0) {
      errors.push('timeout must be a positive number or null');
    }
  }

  if (config.enablePerformanceObserver !== undefined && typeof config.enablePerformanceObserver !== 'boolean') {
    errors.push('enablePerformanceObserver must be a boolean');
  }

  if (
    config.printPlaceholder !== undefined &&
    config.printPlaceholder !== null &&
    typeof config.printPlaceholder !== 'string'
  ) {
    errors.push('printPlaceholder must be a string or null');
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
        <filter id="collar-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Cat Body (rendered first, behind collar) -->
      <g class="cat-loader__body">
        <!-- Body -->
        <ellipse cx="60" cy="70" rx="20" ry="18" fill="var(--cat-color-fur-primary, #F4A460)" stroke="var(--cat-color-fur-border, #D07A3F)" stroke-width="1.5"/>
        <!-- Tail -->
        <path d="M 80 70 Q 90 60 95 50 Q 90 55 85 60" stroke="var(--cat-color-fur-border, #D07A3F)" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Hind paws (static) -->
        <ellipse cx="50" cy="85" rx="6" ry="8" fill="var(--cat-color-fur-primary, #F4A460)" stroke="var(--cat-color-fur-border, #D07A3F)" stroke-width="1"/>
        <ellipse cx="70" cy="85" rx="6" ry="8" fill="var(--cat-color-fur-primary, #F4A460)" stroke="var(--cat-color-fur-border, #D07A3F)" stroke-width="1"/>
      </g>
      
      <!-- Protective Collar (around neck) - rendered before head so head appears in front -->
      <!-- Head center is at y=40, paw is at y=75, collar positioned between them at y=45 -->
      <g class="cat-loader__collar" transform-origin="60 45">
        <!-- Collar base ring (outer) -->
        <circle cx="60" cy="45" r="27" fill="none" stroke="var(--cat-color-collar-base, #FFD700)" stroke-width="8" opacity="0.9" filter="url(#collar-glow)"/>
        <!-- Collar segments for visible rotation (8 segments with alternating colors) -->
        <g class="cat-loader__collar-segments">
          <!-- Segment 1 (0-45deg) - Gold -->
          <path d="M 60 18 A 27 27 0 0 1 79.1 25.9" stroke="var(--cat-color-collar-base, #FFD700)" stroke-width="7" fill="none" stroke-linecap="round"/>
          <!-- Segment 2 (45-90deg) - Yellow highlight -->
          <path d="M 79.1 25.9 A 27 27 0 0 1 87 45" stroke="var(--cat-color-collar-highlight, #FFE44D)" stroke-width="7" fill="none" stroke-linecap="round"/>
          <!-- Segment 3 (90-135deg) - Gold -->
          <path d="M 87 45 A 27 27 0 0 1 79.1 64.1" stroke="var(--cat-color-collar-base, #FFD700)" stroke-width="7" fill="none" stroke-linecap="round"/>
          <!-- Segment 4 (135-180deg) - Yellow highlight -->
          <path d="M 79.1 64.1 A 27 27 0 0 1 60 72" stroke="var(--cat-color-collar-highlight, #FFE44D)" stroke-width="7" fill="none" stroke-linecap="round"/>
          <!-- Segment 5 (180-225deg) - Gold -->
          <path d="M 60 72 A 27 27 0 0 1 40.9 64.1" stroke="var(--cat-color-collar-base, #FFD700)" stroke-width="7" fill="none" stroke-linecap="round"/>
          <!-- Segment 6 (225-270deg) - Yellow highlight -->
          <path d="M 40.9 64.1 A 27 27 0 0 1 33 45" stroke="var(--cat-color-collar-highlight, #FFE44D)" stroke-width="7" fill="none" stroke-linecap="round"/>
          <!-- Segment 7 (270-315deg) - Gold -->
          <path d="M 33 45 A 27 27 0 0 1 40.9 25.9" stroke="var(--cat-color-collar-base, #FFD700)" stroke-width="7" fill="none" stroke-linecap="round"/>
          <!-- Segment 8 (315-360deg) - Yellow highlight -->
          <path d="M 40.9 25.9 A 27 27 0 0 1 60 18" stroke="var(--cat-color-collar-highlight, #FFE44D)" stroke-width="7" fill="none" stroke-linecap="round"/>
        </g>
        <!-- Inner ring for depth -->
        <circle cx="60" cy="45" r="23" fill="none" stroke="var(--cat-color-collar-base, #FFD700)" stroke-width="2" opacity="0.5"/>
      </g>
      
      <!-- Head (rendered last, in front of collar) -->
      <g class="cat-loader__head">
        <!-- Head -->
        <circle cx="60" cy="40" r="25" fill="var(--cat-color-fur-primary, #F4A460)" stroke="var(--cat-color-fur-border, #D07A3F)" stroke-width="1.5"/>
        <!-- Ears (bigger, rounded, cat-like - not pointy) -->
        <!-- Left ear - rounded triangle with wider base, moved toward center -->
        <path d="M 36 32 Q 40 10 46 10 Q 52 10 56 32" fill="var(--cat-color-fur-primary, #F4A460)" stroke="var(--cat-color-fur-border, #D07A3F)" stroke-width="1.5" stroke-linejoin="round"/>
        <!-- Right ear - rounded triangle with wider base, moved toward center -->
        <path d="M 64 32 Q 68 10 74 10 Q 80 10 84 32" fill="var(--cat-color-fur-primary, #F4A460)" stroke="var(--cat-color-fur-border, #D07A3F)" stroke-width="1.5" stroke-linejoin="round"/>
        <!-- Inner ears (rounded, bigger) -->
        <path d="M 38 30 Q 42 16 48 16 Q 50 16 52 30" fill="var(--cat-color-fur-shadow, #D2691E)"/>
        <path d="M 66 30 Q 70 16 76 16 Q 78 16 80 30" fill="var(--cat-color-fur-shadow, #D2691E)"/>
        <!-- Eyes -->
        <circle cx="55" cy="38" r="3" fill="#000"/>
        <circle cx="65" cy="38" r="3" fill="#000"/>
        <!-- Nose -->
        <path d="M 58 42 L 60 45 L 62 42 Z" fill="#FF69B4"/>
        <!-- Mouth -->
        <path d="M 60 45 Q 55 48 50 46" stroke="#000" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <path d="M 60 45 Q 65 48 70 46" stroke="#000" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      </g>
      
      <!-- Front Paw (animated - right side, reaching toward collar) -->
      <g class="cat-loader__paw" transform-origin="78 68">
        <ellipse cx="78" cy="68" rx="7" ry="9" fill="var(--cat-color-fur-primary, #F4A460)" stroke="var(--cat-color-fur-border, #D07A3F)" stroke-width="1"/>
        <!-- Paw pads -->
        <circle cx="75" cy="70" r="2" fill="var(--cat-color-fur-shadow, #D2691E)"/>
        <circle cx="78" cy="72" r="2" fill="var(--cat-color-fur-shadow, #D2691E)"/>
        <circle cx="81" cy="70" r="2" fill="var(--cat-color-fur-shadow, #D2691E)"/>
      </g>
    </svg>
  `;
}

/**
 * Creates keyframe animation for paw nudge
 * @param {string} instanceId - Unique instance ID
 * @returns {string} CSS keyframes
 */
function createPawNudgeKeyframes(instanceId) {
  return `
    @keyframes paw-nudge-${instanceId} {
      0%, 100% {
        transform: translateX(0) translateY(0) rotate(180deg);
      }
      20% {
        transform: translateX(-8px) translateY(4px) rotate(175deg);
      }
      40% {
        transform: translateX(-12px) translateY(8px) rotate(172deg);
      }
      50% {
        transform: translateX(-15px) translateY(10px) rotate(170deg);
      }
      60% {
        transform: translateX(-12px) translateY(8px) rotate(172deg);
      }
      80% {
        transform: translateX(-6px) translateY(4px) rotate(176deg);
      }
    }`;
}

/**
 * Creates keyframe animation for collar rotation
 * @param {string} instanceId - Unique instance ID
 * @returns {string} CSS keyframes
 */
function createCollarRotateKeyframes(instanceId) {
  return `
    @keyframes collar-rotate-${instanceId} {
      /* Cycle 1: Paw nudge (0-50% of cycle 1 = 0-8.33%): Rotate 120deg - synchronized with paw */
      0% {
        transform: rotate(0deg);
      }
      7.5% {
        transform: rotate(120deg);
      }
      8.33% {
        transform: rotate(120deg);
      }
      /* Cycle 1: Paw return (50-100% of cycle 1 = 8.33-16.67%): Pause - synchronized with paw */
      16.67% {
        transform: rotate(120deg);
      }
      /* Cycle 2: Paw nudge (0-50% of cycle 2 = 16.67-25%): Rotate to 240deg */
      24.17% {
        transform: rotate(240deg);
      }
      25% {
        transform: rotate(240deg);
      }
      /* Cycle 2: Paw return (50-100% of cycle 2 = 25-33.33%): Pause */
      33.33% {
        transform: rotate(240deg);
      }
      /* Cycle 3: Paw nudge (0-50% of cycle 3 = 33.33-41.67%): Rotate to 360deg */
      40.83% {
        transform: rotate(360deg);
      }
      41.67% {
        transform: rotate(360deg);
      }
      /* Cycle 3: Paw return (50-100% of cycle 3 = 41.67-50%): Pause */
      50% {
        transform: rotate(360deg);
      }
      /* Cycle 4: Paw nudge (0-50% of cycle 4 = 50-58.33%): Rotate to 480deg (120deg) */
      57.5% {
        transform: rotate(480deg);
      }
      58.33% {
        transform: rotate(480deg);
      }
      /* Cycle 4: Paw return (50-100% of cycle 4 = 58.33-66.67%): Pause */
      66.67% {
        transform: rotate(480deg);
      }
      /* Cycle 5: Paw nudge (0-50% of cycle 5 = 66.67-75%): Rotate to 600deg (240deg) */
      74.17% {
        transform: rotate(600deg);
      }
      75% {
        transform: rotate(600deg);
      }
      /* Cycle 5: Paw return (50-100% of cycle 5 = 75-83.33%): Pause */
      83.33% {
        transform: rotate(600deg);
      }
      /* Cycle 6: Paw nudge (0-50% of cycle 6 = 83.33-91.67%): Rotate to 720deg (360deg) */
      90.83% {
        transform: rotate(720deg);
      }
      91.67% {
        transform: rotate(720deg);
      }
      /* Cycle 6: Paw return (50-100% of cycle 6 = 91.67-100%): Pause */
      100% {
        transform: rotate(720deg);
      }
    }`;
}

/**
 * Creates keyframe animations for wobble and bob
 * @param {string} instanceId - Unique instance ID
 * @returns {string} CSS keyframes
 */
function createWobbleAndBobKeyframes(instanceId) {
  return `
    @keyframes collar-wobble-${instanceId} {
      0%, 100% {
        transform: translateX(0) translateY(0);
      }
      25% {
        transform: translateX(1px) translateY(1px);
      }
      45% {
        transform: translateX(-2px) translateY(-1px);
      }
      65% {
        transform: translateX(1px) translateY(0);
      }
      85% {
        transform: translateX(-1px) translateY(0);
      }
    }
    
    @keyframes body-bob-${instanceId} {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-2px);
      }
    }`;
}

/**
 * Creates animation application rules
 * @param {string} scopeId - CSS scope selector
 * @param {string} instanceId - Unique instance ID
 * @param {number} duration - Animation duration in ms
 * @returns {string} CSS rules
 */
function createAnimationRules(scopeId, instanceId, duration) {
  return `
    ${scopeId}.cat-loader .cat-loader__paw {
      animation: paw-nudge-${instanceId} ${duration}ms var(--cat-motion-easing-elastic, cubic-bezier(0.34, 1.56, 0.64, 1)) infinite;
    }
    
    ${scopeId}.cat-loader .cat-loader__collar {
      transform-origin: 60px 45px;
      animation: collar-rotate-${instanceId} ${duration * 6}ms var(--cat-motion-easing-ease-in-out, cubic-bezier(0.4, 0, 0.2, 1)) infinite;
    }
    
    ${scopeId}.cat-loader .cat-loader__collar-segments {
      transform-origin: 60px 45px;
      animation: collar-wobble-${instanceId} ${duration}ms var(--cat-motion-easing-elastic, cubic-bezier(0.34, 1.56, 0.64, 1)) infinite;
    }
    
    ${scopeId}.cat-loader .cat-loader__body {
      animation: body-bob-${instanceId} ${duration * 2}ms var(--cat-motion-easing-ease-in-out, cubic-bezier(0.4, 0, 0.2, 1)) infinite;
    }`;
}

/**
 * Creates media query rules for reduced motion, print, contrast, and transparency
 * @param {string} scopeId - CSS scope selector
 * @param {string} instanceId - Unique instance ID
 * @param {number} duration - Animation duration in ms
 * @returns {string} CSS media query rules
 */
function createMediaQueryRules(scopeId, instanceId, duration) {
  return `
    @media (prefers-reduced-motion: reduce) {
      ${scopeId}.cat-loader .cat-loader__paw {
        animation-duration: ${duration * 3}ms;
      }
      ${scopeId}.cat-loader .cat-loader__collar {
        animation: collar-rotate-${instanceId} ${duration * 12}ms var(--cat-motion-easing-ease-in-out, cubic-bezier(0.4, 0, 0.2, 1)) infinite;
      }
      ${scopeId}.cat-loader .cat-loader__collar-segments {
        animation: none; /* Wobble disabled in reduced motion */
      }
      ${scopeId}.cat-loader .cat-loader__body {
        animation: none;
      }
    }
    
    ${scopeId}.cat-loader .cat-loader__print-placeholder {
      display: none;
    }
    
    @media print {
      ${scopeId}.cat-loader {
        display: none !important;
      }
      
      ${scopeId}.cat-loader .cat-loader__print-placeholder {
        display: block !important;
        color: #000;
        font-size: 12px;
        text-align: center;
      }
    }
    
    @media (prefers-contrast: more) {
      ${scopeId}.cat-loader .cat-loader__paw,
      ${scopeId}.cat-loader .cat-loader__body circle,
      ${scopeId}.cat-loader .cat-loader__body ellipse,
      ${scopeId}.cat-loader .cat-loader__body path,
      ${scopeId}.cat-loader .cat-loader__collar circle {
        stroke: currentColor;
        stroke-width: 2;
      }
    }
    
    @media (prefers-reduced-transparency: reduce) {
      ${scopeId}.cat-loader .cat-loader__collar {
        opacity: 0.8 !important;
        filter: none !important;
      }
    }`;
}

/**
 * Creates animation CSS
 * @param {number} animationSpeed - Animation speed multiplier
 * @param {string} instanceId - Unique instance ID for scoping
 * @returns {string} CSS string
 */
function createAnimationCSS(animationSpeed, instanceId) {
  const baseDuration = 1200; // Base duration in ms
  const duration = baseDuration / animationSpeed;
  const scopeId = instanceId ? `[data-instance-id="${instanceId}"]` : '';

  return (
    createPawNudgeKeyframes(instanceId) +
    createCollarRotateKeyframes(instanceId) +
    createWobbleAndBobKeyframes(instanceId) +
    createAnimationRules(scopeId, instanceId, duration) +
    createMediaQueryRules(scopeId, instanceId, duration)
  );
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
    this.eventListeners = new Map(); // Track event listeners for on/off helpers
    this.previousTheme = this.getTheme(); // Track theme for theme-changed event
    this.timeoutTimer = null; // Track timeout timer
    this.performanceObserver = null; // Track Performance Observer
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
    this.wrapper.setAttribute('data-instance-id', this.instanceId);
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

    // Create SVG with fallback handling
    const svgContainer = document.createElement('div');
    svgContainer.className = 'cat-loader__svg-container';
    try {
      svgContainer.innerHTML = createCatSVG(this.config.size);
    } catch (error) {
      // Fallback to static text if SVG creation fails
      this.handleError(error, 'SVGCreationError');
      const fallbackText = document.createElement('div');
      fallbackText.className = 'cat-loader__fallback';
      fallbackText.style.cssText = 'text-align: center; padding: 20px; font-size: 14px; color: currentColor;';
      fallbackText.textContent = 'Loading...';
      svgContainer.appendChild(fallbackText);
    }
    this.wrapper.appendChild(svgContainer);

    // Create label if provided
    if (this.config.label) {
      const label = document.createElement('div');
      label.className = 'cat-loader__label';
      label.textContent = this.config.label;
      this.wrapper.appendChild(label);
    }

    // Create print placeholder if provided
    if (this.config.printPlaceholder) {
      const printPlaceholder = document.createElement('div');
      printPlaceholder.className = 'cat-loader__print-placeholder';
      printPlaceholder.textContent = this.config.printPlaceholder;
      this.wrapper.appendChild(printPlaceholder);
    }

    // Create style element for animations
    this.styleElement = document.createElement('style');
    this.styleElement.textContent = createAnimationCSS(this.config.animationSpeed, this.instanceId);
    this.wrapper.appendChild(this.styleElement);
  }

  /**
   * Updates the label
   * @param {string} label - New label text
   */
  setLabel(label) {
    if (typeof label !== 'string') {
      this.handleError(new Error('Label must be a string'), 'InvalidLabel');
      return;
    }

    try {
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
    } catch (error) {
      this.handleError(error, 'SetLabelError');
    }
  }

  /**
   * Sets the theme
   * @param {string} theme - Theme ('auto', 'light', or 'dark')
   */
  setTheme(theme) {
    if (!['auto', 'light', 'dark'].includes(theme)) {
      this.handleError(new Error('Theme must be "auto", "light", or "dark"'), 'InvalidTheme');
      return;
    }

    const oldTheme = this.previousTheme;
    this.config.theme = theme;
    const newTheme = this.getTheme();

    if (this.wrapper) {
      // Remove existing theme classes
      this.wrapper.classList.remove('cat-loader--light', 'cat-loader--dark');
      // Add new theme class
      this.wrapper.classList.add(`cat-loader--${newTheme}`);
    }

    // Emit theme-changed event if theme actually changed
    if (oldTheme !== newTheme) {
      this.previousTheme = newTheme;
      this.emitEvent('cat-loader-theme-changed', {
        instanceId: this.instanceId,
        timestamp: Date.now(),
        oldTheme,
        newTheme,
      });
    }
  }

  /**
   * Starts the loader
   */
  start() {
    if (this.isStarted) {
      return; // Already started
    }

    try {
      this.createDOM();
      this.container.appendChild(this.wrapper);
      this.isStarted = true;
      this.startTime = Date.now();

      // Create performance mark
      if (typeof performance !== 'undefined' && performance.mark) {
        try {
          performance.mark(`${this.instanceId}-start`);
        } catch {
          // Ignore performance mark errors
        }
      }

      // Emit start event
      this.emitEvent('cat-loader-start', {
        instanceId: this.instanceId,
        timestamp: this.startTime,
        size: this.config.size,
        theme: this.getTheme(),
      });

      // Set up timeout if configured
      if (this.config.timeout && this.config.timeout > 0) {
        this.timeoutTimer = setTimeout(() => {
          if (this.isStarted) {
            this.emitEvent('cat-loader-timeout', {
              instanceId: this.instanceId,
              timestamp: Date.now(),
              duration: Date.now() - this.startTime,
              timeout: this.config.timeout,
            });
          }
        }, this.config.timeout);
      }

      // Set up Performance Observer if enabled
      if (this.config.enablePerformanceObserver && typeof PerformanceObserver !== 'undefined') {
        try {
          this.performanceObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            entries.forEach((entry) => {
              if (entry.name === `${this.instanceId}-dwell` && entry.entryType === 'measure') {
                // Performance measure was created, can be used for analytics
                this.emitEvent('cat-loader-performance-measure', {
                  instanceId: this.instanceId,
                  timestamp: Date.now(),
                  duration: entry.duration,
                  startTime: entry.startTime,
                });
              }
            });
          });
          this.performanceObserver.observe({ entryTypes: ['measure'] });
        } catch (error) {
          // Performance Observer not supported or failed
          if (!this.config.silent) {
            console.warn('[CatLoader] Performance Observer not available:', error);
          }
        }
      }
    } catch (error) {
      this.handleError(error, 'StartError');
      // Attempt cleanup
      if (this.wrapper && this.wrapper.parentNode) {
        try {
          this.wrapper.parentNode.removeChild(this.wrapper);
        } catch {
          // Ignore cleanup errors
        }
      }
      this.wrapper = null;
      this.styleElement = null;
      throw error;
    }
  }

  /**
   * Stops the loader
   */
  stop() {
    if (!this.isStarted) {
      return; // Not started
    }

    try {
      // Clear timeout timer if set
      if (this.timeoutTimer) {
        clearTimeout(this.timeoutTimer);
        this.timeoutTimer = null;
      }

      const duration = this.startTime ? Date.now() - this.startTime : 0;

      // Create performance measure
      if (typeof performance !== 'undefined' && performance.measure && this.startTime) {
        try {
          performance.measure(`${this.instanceId}-dwell`, `${this.instanceId}-start`);
        } catch {
          // Ignore performance measure errors
        }
      }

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
    } catch (error) {
      this.handleError(error, 'StopError');
      // Attempt cleanup
      this.wrapper = null;
      this.styleElement = null;
      this.isStarted = false;
      throw error;
    }
  }

  /**
   * Destroys the loader instance
   */
  destroy() {
    try {
      // Clear timeout timer if set
      if (this.timeoutTimer) {
        clearTimeout(this.timeoutTimer);
        this.timeoutTimer = null;
      }

      // Disconnect Performance Observer if set
      if (this.performanceObserver) {
        try {
          this.performanceObserver.disconnect();
        } catch {
          // Ignore disconnect errors
        }
        this.performanceObserver = null;
      }

      this.stop();
      // Remove all DOM event listeners
      if (this._domEventHandlers) {
        this._domEventHandlers.forEach((handlers, eventName) => {
          handlers.forEach((h) => {
            if (this.container) {
              this.container.removeEventListener(eventName, h.handler);
            }
          });
        });
        this._domEventHandlers.clear();
      }
      // Remove all event listeners
      this.eventListeners.clear();
      this.wrapper = null;
      this.styleElement = null;
      this.container = null;
      this.config = null;
    } catch (error) {
      this.handleError(error, 'DestroyError');
      // Force cleanup
      if (this._domEventHandlers) {
        this._domEventHandlers.forEach((handlers, eventName) => {
          handlers.forEach((h) => {
            if (this.container) {
              this.container.removeEventListener(eventName, h.handler);
            }
          });
        });
        this._domEventHandlers.clear();
      }
      this.eventListeners.clear();
      this.wrapper = null;
      this.styleElement = null;
      this.container = null;
      this.config = null;
    }
  }

  /**
   * Handles errors with optional silent mode and error event emission
   * @param {Error} error - Error object
   * @param {string} errorType - Error type identifier
   */
  handleError(error, errorType = 'UnknownError') {
    if (!this.config.silent) {
      console.warn(`[CatLoader] ${errorType}:`, error.message);
    }

    // Emit error event
    this.emitEvent('cat-loader-error', {
      instanceId: this.instanceId,
      timestamp: Date.now(),
      error: {
        type: errorType,
        message: error.message,
        stack: error.stack,
      },
    });
  }

  /**
   * Emits a custom event
   * @param {string} eventName - Event name
   * @param {Object} detail - Event detail
   */
  emitEvent(eventName, detail) {
    if (!this.container) return;

    try {
      const event = new CustomEvent(eventName, {
        detail,
        bubbles: true,
        cancelable: true,
      });

      this.container.dispatchEvent(event);

      // Call onEvent callback if provided
      if (this.config.onEvent && typeof this.config.onEvent === 'function') {
        try {
          this.config.onEvent(eventName, detail);
        } catch (callbackError) {
          // Don't break loader if onEvent callback throws
          console.warn('[CatLoader] onEvent callback error:', callbackError);
        }
      }
    } catch (eventError) {
      // Don't break loader if event emission fails
      if (!this.config.silent) {
        console.warn('[CatLoader] Event emission error:', eventError);
      }
    }
  }

  /**
   * Subscribes to an event
   * @param {string} eventName - Event name
   * @param {Function} callback - Callback function
   */
  on(eventName, callback) {
    if (typeof callback !== 'function') {
      throw new Error('Callback must be a function');
    }

    if (!this.eventListeners.has(eventName)) {
      this.eventListeners.set(eventName, []);
    }

    this.eventListeners.get(eventName).push(callback);

    // Also add DOM event listener for consistency
    if (this.container) {
      const handler = (e) => {
        callback(e.detail);
      };
      this.container.addEventListener(eventName, handler);
      // Store handler reference for cleanup
      if (!this._domEventHandlers) {
        this._domEventHandlers = new Map();
      }
      if (!this._domEventHandlers.has(eventName)) {
        this._domEventHandlers.set(eventName, []);
      }
      this._domEventHandlers.get(eventName).push({ handler, callback });
    }
  }

  /**
   * Unsubscribes from an event
   * @param {string} eventName - Event name
   * @param {Function} callback - Callback function to remove (optional, removes all if not provided)
   */
  off(eventName, callback) {
    if (callback) {
      // Remove specific callback
      if (this.eventListeners.has(eventName)) {
        const listeners = this.eventListeners.get(eventName);
        const index = listeners.indexOf(callback);
        if (index > -1) {
          listeners.splice(index, 1);
        }
      }

      // Remove DOM event listener
      if (this._domEventHandlers && this._domEventHandlers.has(eventName)) {
        const handlers = this._domEventHandlers.get(eventName);
        const handlerEntry = handlers.find((h) => h.callback === callback);
        if (handlerEntry && this.container) {
          this.container.removeEventListener(eventName, handlerEntry.handler);
          handlers.splice(handlers.indexOf(handlerEntry), 1);
        }
      }
    } else {
      // Remove all callbacks for this event
      if (this.eventListeners.has(eventName)) {
        this.eventListeners.delete(eventName);
      }

      // Remove all DOM event listeners
      if (this._domEventHandlers && this._domEventHandlers.has(eventName)) {
        const handlers = this._domEventHandlers.get(eventName);
        handlers.forEach((h) => {
          if (this.container) {
            this.container.removeEventListener(eventName, h.handler);
          }
        });
        this._domEventHandlers.delete(eventName);
      }
    }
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
