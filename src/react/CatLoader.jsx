/**
 * Cat Loader React Component
 *
 * @module @cat-loader/react
 */

import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { CatLoader } from '../cat-loader-factory.js';
import '../tokens.css';

/**
 * React component props
 * @typedef {Object} CatLoaderProps
 * @property {number} [size=120] - Size of the loader in pixels
 * @property {string} [theme='auto'] - Theme: 'auto', 'light', or 'dark'
 * @property {number} [animationSpeed=1.0] - Animation speed multiplier
 * @property {string} [label=''] - Label text displayed below loader
 * @property {string} [ariaLabel='Loading'] - Accessibility label
 * @property {number|null} [timeout=null] - Timeout in milliseconds (null = no timeout)
 * @property {boolean} [enablePerformanceObserver=false] - Enable Performance Observer integration
 * @property {Function} [onEvent] - Callback function for all events (eventName, payload)
 * @property {Function} [onStart] - Callback when loader starts
 * @property {Function} [onStop] - Callback when loader stops
 * @property {Function} [onThemeChanged] - Callback when theme changes
 * @property {Function} [onError] - Callback when error occurs
 * @property {Function} [onTimeout] - Callback when timeout is reached
 * @property {Function} [onPerformanceMeasure] - Callback when performance measure is created
 */

/**
 * CatLoader React Component
 * @param {CatLoaderProps} props - Component props
 * @param {React.Ref} ref - Forwarded ref
 */
export const CatLoaderComponent = forwardRef((props, ref) => {
  const {
    size = 120,
    theme = 'auto',
    animationSpeed = 1.0,
    label = '',
    ariaLabel = 'Loading',
    timeout = null,
    enablePerformanceObserver = false,
    onEvent,
    onStart,
    onStop,
    onThemeChanged,
    onError,
    onTimeout,
    onPerformanceMeasure,
    ...restProps
  } = props;

  const containerRef = useRef(null);
  const loaderInstanceRef = useRef(null);

  // Expose loader instance methods via ref
  useImperativeHandle(ref, () => ({
    start: () => loaderInstanceRef.current?.start(),
    stop: () => loaderInstanceRef.current?.stop(),
    destroy: () => {
      if (loaderInstanceRef.current) {
        loaderInstanceRef.current.destroy();
        loaderInstanceRef.current = null;
      }
    },
    setLabel: (text) => loaderInstanceRef.current?.setLabel(text),
    setTheme: (newTheme) => loaderInstanceRef.current?.setTheme(newTheme),
    getInstance: () => loaderInstanceRef.current,
  }));

  // Create and manage loader instance
  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    // Destroy existing instance if props change
    if (loaderInstanceRef.current) {
      loaderInstanceRef.current.destroy();
      loaderInstanceRef.current = null;
    }

    // Create new instance
    const loader = CatLoader(containerRef.current, {
      size,
      theme,
      animationSpeed,
      label,
      ariaLabel,
      timeout,
      enablePerformanceObserver,
      onEvent,
    });

    loaderInstanceRef.current = loader;

    // Set up event listeners
    const handleStart = (e) => {
      if (onStart) onStart(e);
    };
    const handleStop = (e) => {
      if (onStop) onStop(e);
    };
    const handleThemeChanged = (e) => {
      if (onThemeChanged) onThemeChanged(e);
    };
    const handleError = (e) => {
      if (onError) onError(e);
    };
    const handleTimeout = (e) => {
      if (onTimeout) onTimeout(e);
    };
    const handlePerformanceMeasure = (e) => {
      if (onPerformanceMeasure) onPerformanceMeasure(e);
    };

    if (onStart) {
      containerRef.current.addEventListener('cat-loader-start', handleStart);
    }
    if (onStop) {
      containerRef.current.addEventListener('cat-loader-stop', handleStop);
    }
    if (onThemeChanged) {
      containerRef.current.addEventListener('cat-loader-theme-changed', handleThemeChanged);
    }
    if (onError) {
      containerRef.current.addEventListener('cat-loader-error', handleError);
    }
    if (onTimeout) {
      containerRef.current.addEventListener('cat-loader-timeout', handleTimeout);
    }
    if (onPerformanceMeasure) {
      containerRef.current.addEventListener('cat-loader-performance-measure', handlePerformanceMeasure);
    }

    // Start the loader
    loader.start();

    // Cleanup
    return () => {
      if (loaderInstanceRef.current) {
        loaderInstanceRef.current.destroy();
        loaderInstanceRef.current = null;
      }
      if (containerRef.current) {
        if (onStart) {
          containerRef.current.removeEventListener('cat-loader-start', handleStart);
        }
        if (onStop) {
          containerRef.current.removeEventListener('cat-loader-stop', handleStop);
        }
        if (onThemeChanged) {
          containerRef.current.removeEventListener('cat-loader-theme-changed', handleThemeChanged);
        }
        if (onError) {
          containerRef.current.removeEventListener('cat-loader-error', handleError);
        }
        if (onTimeout) {
          containerRef.current.removeEventListener('cat-loader-timeout', handleTimeout);
        }
        if (onPerformanceMeasure) {
          containerRef.current.removeEventListener('cat-loader-performance-measure', handlePerformanceMeasure);
        }
      }
    };
  }, [
    size,
    theme,
    animationSpeed,
    label,
    ariaLabel,
    timeout,
    enablePerformanceObserver,
    onEvent,
    onStart,
    onStop,
    onThemeChanged,
    onError,
    onTimeout,
    onPerformanceMeasure,
  ]);

  // Update loader when props change
  useEffect(() => {
    if (loaderInstanceRef.current) {
      if (loaderInstanceRef.current.config.label !== label) {
        loaderInstanceRef.current.setLabel(label);
      }
      if (loaderInstanceRef.current.getTheme() !== theme) {
        loaderInstanceRef.current.setTheme(theme);
      }
    }
  }, [label, theme]);

  return <div ref={containerRef} {...restProps} />;
});

CatLoaderComponent.displayName = 'CatLoader';

export default CatLoaderComponent;
