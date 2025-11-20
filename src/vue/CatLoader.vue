<template>
  <div ref="containerRef" v-bind="$attrs"></div>
</template>

<script>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { CatLoader } from '../cat-loader-factory.js';
import '../tokens.css';

/**
 * CatLoader Vue Component
 */
export default {
  name: 'CatLoader',
  inheritAttrs: false,
  props: {
    size: {
      type: Number,
      default: 120,
      validator: (value) => value > 0,
    },
    theme: {
      type: String,
      default: 'auto',
      validator: (value) => ['auto', 'light', 'dark'].includes(value),
    },
    animationSpeed: {
      type: Number,
      default: 1.0,
      validator: (value) => value > 0,
    },
    label: {
      type: String,
      default: '',
    },
    ariaLabel: {
      type: String,
      default: 'Loading',
    },
    timeout: {
      type: Number,
      default: null,
      validator: (value) => value === null || value > 0,
    },
    enablePerformanceObserver: {
      type: Boolean,
      default: false,
    },
    onEvent: {
      type: Function,
      default: null,
    },
  },
  emits: ['start', 'stop', 'theme-changed', 'error', 'timeout', 'performance-measure'],
  setup(props, { emit }) {
    const containerRef = ref(null);
    let loaderInstance = null;
    const eventHandlers = [];

    const createLoader = () => {
      if (!containerRef.value) {
        return;
      }

      // Destroy existing instance
      if (loaderInstance) {
        loaderInstance.destroy();
        loaderInstance = null;
      }

      // Create new instance
      loaderInstance = CatLoader(containerRef.value, {
        size: props.size,
        theme: props.theme,
        animationSpeed: props.animationSpeed,
        label: props.label,
        ariaLabel: props.ariaLabel,
        timeout: props.timeout,
        enablePerformanceObserver: props.enablePerformanceObserver,
        onEvent: props.onEvent,
      });

      // Set up event listeners with stored handlers for proper cleanup
      if (containerRef.value) {
        const handleStart = () => {
          emit('start');
        };
        const handleStop = () => {
          emit('stop');
        };
        const handleThemeChanged = (e) => {
          emit('theme-changed', e.detail);
        };
        const handleError = (e) => {
          emit('error', e.detail);
        };
        const handleTimeout = (e) => {
          emit('timeout', e.detail);
        };
        const handlePerformanceMeasure = (e) => {
          emit('performance-measure', e.detail);
        };

        containerRef.value.addEventListener('cat-loader-start', handleStart);
        containerRef.value.addEventListener('cat-loader-stop', handleStop);
        containerRef.value.addEventListener('cat-loader-theme-changed', handleThemeChanged);
        containerRef.value.addEventListener('cat-loader-error', handleError);
        containerRef.value.addEventListener('cat-loader-timeout', handleTimeout);
        containerRef.value.addEventListener('cat-loader-performance-measure', handlePerformanceMeasure);

        // Store handlers for cleanup
        eventHandlers.push(
          { element: containerRef.value, event: 'cat-loader-start', handler: handleStart },
          { element: containerRef.value, event: 'cat-loader-stop', handler: handleStop },
          { element: containerRef.value, event: 'cat-loader-theme-changed', handler: handleThemeChanged },
          { element: containerRef.value, event: 'cat-loader-error', handler: handleError },
          { element: containerRef.value, event: 'cat-loader-timeout', handler: handleTimeout },
          { element: containerRef.value, event: 'cat-loader-performance-measure', handler: handlePerformanceMeasure }
        );
      }

      // Start the loader
      loaderInstance.start();
    };

    const destroyLoader = () => {
      // Remove all event listeners
      eventHandlers.forEach(({ element, event, handler }) => {
        element.removeEventListener(event, handler);
      });
      eventHandlers.length = 0;

      if (loaderInstance) {
        loaderInstance.destroy();
        loaderInstance = null;
      }
    };

    onMounted(() => {
      createLoader();
    });

    onUnmounted(() => {
      destroyLoader();
    });

    // Watch for prop changes
    watch(
      () => [
        props.size,
        props.theme,
        props.animationSpeed,
        props.label,
        props.ariaLabel,
        props.timeout,
        props.enablePerformanceObserver,
        props.onEvent,
      ],
      () => {
        createLoader();
      }
    );

    // Expose methods
    return {
      containerRef,
      start: () => loaderInstance?.start(),
      stop: () => loaderInstance?.stop(),
      destroy: destroyLoader,
      setLabel: (text) => loaderInstance?.setLabel(text),
      setTheme: (theme) => loaderInstance?.setTheme(theme),
      getInstance: () => loaderInstance,
    };
  },
};
</script>
