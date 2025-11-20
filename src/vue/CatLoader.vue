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
  },
  emits: ['start', 'stop', 'theme-changed', 'error'],
  setup(props, { emit }) {
    const containerRef = ref(null);
    let loaderInstance = null;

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
      });

      // Set up event listeners
      if (containerRef.value) {
        containerRef.value.addEventListener('cat-loader-start', () => {
          emit('start');
        });
        containerRef.value.addEventListener('cat-loader-stop', () => {
          emit('stop');
        });
        containerRef.value.addEventListener('cat-loader-theme-changed', (e) => {
          emit('theme-changed', e.detail);
        });
        containerRef.value.addEventListener('cat-loader-error', (e) => {
          emit('error', e.detail);
        });
      }

      // Start the loader
      loaderInstance.start();
    };

    const destroyLoader = () => {
      if (loaderInstance) {
        loaderInstance.destroy();
        loaderInstance = null;
      }
      if (containerRef.value) {
        containerRef.value.removeEventListener('cat-loader-start', () => {
          emit('start');
        });
        containerRef.value.removeEventListener('cat-loader-stop', () => {
          emit('stop');
        });
        containerRef.value.removeEventListener('cat-loader-theme-changed', (e) => {
          emit('theme-changed', e.detail);
        });
        containerRef.value.removeEventListener('cat-loader-error', (e) => {
          emit('error', e.detail);
        });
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
      () => [props.size, props.theme, props.animationSpeed, props.label, props.ariaLabel],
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

