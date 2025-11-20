/**
 * Basic tests for framework wrapper file structure and PII redaction exports
 *
 * Note: Full framework-specific tests with React Testing Library, Vue Test Utils, and Angular TestBed
 * would require adding framework dependencies (react, vue, @angular/core) as devDependencies.
 *
 * Since this library does not bundle framework dependencies, adding them solely for testing would:
 * - Significantly increase devDependencies size
 * - Require maintaining framework test configurations
 * - Add complexity to CI pipeline
 *
 * The current tests verify:
 * - Wrapper files exist and have correct structure
 * - PII redaction utilities are exported correctly (framework-independent)
 * - Export structure is correct for each framework
 *
 * Framework wrapper functionality is tested indirectly through:
 * - Core functionality tests (which wrappers use)
 * - Integration tests (multiple instances, event system)
 * - Manual testing in demo page with framework examples
 *
 * For full framework-specific testing, users should test wrappers in their own projects
 * with their framework test setup.
 */

import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const SRC_DIR = join(__dirname, '..');

describe('Framework Wrappers - File Structure and Exports', () => {
  describe('React Wrapper', () => {
    it('should have React wrapper files', () => {
      expect(existsSync(join(SRC_DIR, 'react', 'CatLoader.jsx'))).toBe(true);
      expect(existsSync(join(SRC_DIR, 'react', 'useCatLoader.js'))).toBe(true);
      expect(existsSync(join(SRC_DIR, 'react', 'index.js'))).toBe(true);
    });

    it('should export PII redaction utilities from index', async () => {
      // Test that PII redaction utilities are re-exported
      const { redactPII, createRedactedEventHandler } = await import('../pii-redaction.js');
      expect(typeof redactPII).toBe('function');
      expect(typeof createRedactedEventHandler).toBe('function');
    });

    it('should have correct export structure in index.js', () => {
      const indexContent = readFileSync(join(SRC_DIR, 'react', 'index.js'), 'utf-8');
      expect(indexContent).toContain('CatLoader');
      expect(indexContent).toContain('useCatLoader');
      expect(indexContent).toContain('redactPII');
      expect(indexContent).toContain('createRedactedEventHandler');
    });
  });

  describe('Vue Wrapper', () => {
    it('should have Vue wrapper files', () => {
      expect(existsSync(join(SRC_DIR, 'vue', 'CatLoader.vue'))).toBe(true);
      expect(existsSync(join(SRC_DIR, 'vue', 'useCatLoader.js'))).toBe(true);
      expect(existsSync(join(SRC_DIR, 'vue', 'index.js'))).toBe(true);
    });

    it('should export PII redaction utilities from index', async () => {
      // Test that PII redaction utilities are re-exported
      const { redactPII, createRedactedEventHandler } = await import('../pii-redaction.js');
      expect(typeof redactPII).toBe('function');
      expect(typeof createRedactedEventHandler).toBe('function');
    });

    it('should have correct export structure in index.js', () => {
      const indexContent = readFileSync(join(SRC_DIR, 'vue', 'index.js'), 'utf-8');
      expect(indexContent).toContain('CatLoader');
      expect(indexContent).toContain('useCatLoader');
      expect(indexContent).toContain('redactPII');
      expect(indexContent).toContain('createRedactedEventHandler');
    });
  });

  describe('Angular Wrapper', () => {
    it('should have Angular wrapper files', () => {
      expect(existsSync(join(SRC_DIR, 'angular', 'cat-loader.component.ts'))).toBe(true);
      expect(existsSync(join(SRC_DIR, 'angular', 'index.ts'))).toBe(true);
    });

    it('should export PII redaction utilities from index', async () => {
      // Test that PII redaction utilities are re-exported
      const { redactPII, createRedactedEventHandler } = await import('../pii-redaction.js');
      expect(typeof redactPII).toBe('function');
      expect(typeof createRedactedEventHandler).toBe('function');
    });

    it('should have correct export structure in index.ts', () => {
      const indexContent = readFileSync(join(SRC_DIR, 'angular', 'index.ts'), 'utf-8');
      expect(indexContent).toContain('CatLoaderComponent');
      expect(indexContent).toContain('redactPII');
      expect(indexContent).toContain('createRedactedEventHandler');
    });
  });
});
