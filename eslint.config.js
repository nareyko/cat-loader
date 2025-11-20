import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.browser,
        ...globals.es2021,
      },
    },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      // Complexity rules
      complexity: ['warn', { max: 30 }],
      'max-depth': ['warn', { max: 4 }],
      'max-lines-per-function': ['warn', { max: 120, skipBlankLines: true, skipComments: true }],
      'max-params': ['warn', { max: 5 }],
      'max-nested-callbacks': ['warn', { max: 3 }],
    },
  },
  {
    ignores: ['dist/', 'build/', 'coverage/', 'node_modules/', '*.config.js'],
  },
  {
    // More lenient rules for test files
    files: ['**/__tests__/**', '**/*.test.js', '**/tests/**'],
    rules: {
      'max-lines-per-function': 'off',
      'max-nested-callbacks': ['warn', { max: 5 }],
      complexity: 'off',
    },
  },
];
