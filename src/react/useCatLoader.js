/**
 * React Hook for CatLoader
 *
 * @module @cat-loader/react
 */

import { useEffect, useRef, useCallback } from 'react';
import { CatLoader } from '../cat-loader-factory.js';
import '../tokens.css';

/**
 * Hook for programmatic CatLoader control
 * @param {React.RefObject<HTMLElement>} containerRef - Ref to container element
 * @param {Object} options - Loader options
 * @param {number} [options.size=120] - Size of the loader
 * @param {string} [options.theme='auto'] - Theme: 'auto', 'light', or 'dark'
 * @param {number} [options.animationSpeed=1.0] - Animation speed multiplier
 * @param {string} [options.label=''] - Label text
 * @param {string} [options.ariaLabel='Loading'] - Accessibility label
 * @param {number|null} [options.timeout=null] - Timeout in milliseconds (null = no timeout)
 * @param {boolean} [options.enablePerformanceObserver=false] - Enable Performance Observer integration
 * @param {Function} [options.onEvent] - Callback function for all events (eventName, payload)
 * @returns {Object} Loader control methods
 */
export function useCatLoader(containerRef, options = {}) {
  const loaderInstanceRef = useRef(null);
  const {
    size = 120,
    theme = 'auto',
    animationSpeed = 1.0,
    label = '',
    ariaLabel = 'Loading',
    timeout = null,
    enablePerformanceObserver = false,
    onEvent,
  } = options;

  // Create loader instance
  useEffect(() => {
    if (!containerRef?.current) {
      return;
    }

    // Destroy existing instance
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

    // Cleanup
    return () => {
      if (loaderInstanceRef.current) {
        loaderInstanceRef.current.destroy();
        loaderInstanceRef.current = null;
      }
    };
  }, [containerRef, size, theme, animationSpeed, label, ariaLabel, timeout, enablePerformanceObserver, onEvent]);

  const start = useCallback(() => {
    loaderInstanceRef.current?.start();
  }, []);

  const stop = useCallback(() => {
    loaderInstanceRef.current?.stop();
  }, []);

  const destroy = useCallback(() => {
    if (loaderInstanceRef.current) {
      loaderInstanceRef.current.destroy();
      loaderInstanceRef.current = null;
    }
  }, []);

  const setLabel = useCallback((text) => {
    loaderInstanceRef.current?.setLabel(text);
  }, []);

  const setTheme = useCallback((newTheme) => {
    loaderInstanceRef.current?.setTheme(newTheme);
  }, []);

  return {
    start,
    stop,
    destroy,
    setLabel,
    setTheme,
    instance: loaderInstanceRef.current,
  };
}
