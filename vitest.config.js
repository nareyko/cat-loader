import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'happy-dom',
    passWithNoTests: true,
    exclude: [
      'node_modules/',
      'dist/',
      'build/',
      '**/*.config.js',
      'tests/visual/**',
      '**/tests/visual/**',
      '**/*.spec.js',
    ],
    include: ['src/**/*.test.js', 'tests/integration/**/*.test.js', '**/__tests__/**/*.test.js'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'dist/', 'build/', '**/*.config.js', '**/__tests__/**', 'tests/**'],
      thresholds: {
        statements: 80,
        branches: 70,
        functions: 80,
        lines: 80,
      },
    },
  },
});
