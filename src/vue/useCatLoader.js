/**
 * Vue Composable for CatLoader
 *
 * @module @cat-loader/vue
 */

import { ref, onUnmounted, watch } from 'vue';
import { CatLoader } from '../cat-loader-factory.js';
import '../tokens.css';

/**
 * Composable for programmatic CatLoader control
 * @param {Object} options - Loader options
 * @param {number} [options.size=120] - Size of the loader
 * @param {string} [options.theme='auto'] - Theme: 'auto', 'light', or 'dark'
 * @param {number} [options.animationSpeed=1.0] - Animation speed multiplier
 * @param {string} [options.label=''] - Label text
 * @param {string} [options.ariaLabel='Loading'] - Accessibility label
 * @param {number|null} [options.timeout=null] - Timeout in milliseconds (null = no timeout)
 * @param {boolean} [options.enablePerformanceObserver=false] - Enable Performance Observer integration
 * @param {Function} [options.onEvent] - Callback function for all events (eventName, payload)
 * @param {HTMLElement|Ref<HTMLElement>} container - Container element or ref
 * @returns {Object} Reactive loader state and control methods
 */
export function useCatLoader(options = {}, container = null) {
  const loaderInstance = ref(null);
  const isRunning = ref(false);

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

  const containerRef = container || ref(null);

  const createLoader = () => {
    const containerElement = containerRef.value || containerRef;
    if (!containerElement) {
      return;
    }

    // Destroy existing instance
    if (loaderInstance.value) {
      loaderInstance.value.destroy();
      loaderInstance.value = null;
    }

    // Create new instance
    loaderInstance.value = CatLoader(containerElement, {
      size,
      theme,
      animationSpeed,
      label,
      ariaLabel,
      timeout,
      enablePerformanceObserver,
      onEvent,
    });

    isRunning.value = true;
  };

  const destroyLoader = () => {
    if (loaderInstance.value) {
      loaderInstance.value.destroy();
      loaderInstance.value = null;
      isRunning.value = false;
    }
  };

  const start = () => {
    if (!loaderInstance.value) {
      createLoader();
    }
    loaderInstance.value?.start();
    isRunning.value = true;
  };

  const stop = () => {
    loaderInstance.value?.stop();
    isRunning.value = false;
  };

  const setLabel = (text) => {
    loaderInstance.value?.setLabel(text);
  };

  const setTheme = (newTheme) => {
    loaderInstance.value?.setTheme(newTheme);
  };

  // Watch for option changes
  watch(
    () => [size, theme, animationSpeed, label, ariaLabel, timeout, enablePerformanceObserver, onEvent],
    () => {
      if (loaderInstance.value) {
        createLoader();
      }
    }
  );

  // Auto-create on mount if container is provided
  if (containerRef.value || containerRef) {
    createLoader();
  }

  onUnmounted(() => {
    destroyLoader();
  });

  return {
    loaderInstance,
    isRunning,
    containerRef,
    start,
    stop,
    destroy: destroyLoader,
    setLabel,
    setTheme,
  };
}
