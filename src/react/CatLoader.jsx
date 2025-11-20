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
 * @property {Function} [onStart] - Callback when loader starts
 * @property {Function} [onStop] - Callback when loader stops
 * @property {Function} [onThemeChanged] - Callback when theme changes
 * @property {Function} [onError] - Callback when error occurs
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
    onStart,
    onStop,
    onThemeChanged,
    onError,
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
    });

    loaderInstanceRef.current = loader;

    // Set up event listeners
    if (onStart) {
      containerRef.current.addEventListener('cat-loader-start', onStart);
    }
    if (onStop) {
      containerRef.current.addEventListener('cat-loader-stop', onStop);
    }
    if (onThemeChanged) {
      containerRef.current.addEventListener('cat-loader-theme-changed', onThemeChanged);
    }
    if (onError) {
      containerRef.current.addEventListener('cat-loader-error', onError);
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
          containerRef.current.removeEventListener('cat-loader-start', onStart);
        }
        if (onStop) {
          containerRef.current.removeEventListener('cat-loader-stop', onStop);
        }
        if (onThemeChanged) {
          containerRef.current.removeEventListener('cat-loader-theme-changed', onThemeChanged);
        }
        if (onError) {
          containerRef.current.removeEventListener('cat-loader-error', onError);
        }
      }
    };
  }, [size, theme, animationSpeed, label, ariaLabel, onStart, onStop, onThemeChanged, onError]);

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

