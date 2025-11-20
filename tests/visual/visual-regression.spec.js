import { test, expect } from '@playwright/test';

/**
 * Visual Regression Tests for Cat Loader
 *
 * These tests capture screenshots of all key loader states to detect
 * visual regressions in themes, sizes, animations, and shadow DOM mode.
 *
 * To update baselines after intentional changes:
 * npm run test:visual:update
 */

test.beforeEach(async ({ page }) => {
  // Navigate once and wait for custom element to be defined
  await page.goto('/demo.html');
  await page.waitForFunction(() => customElements.get('cat-loader') !== undefined, { timeout: 10000 });
  // Wait a bit for initial render
  await page.waitForTimeout(300);
});

test.describe('Visual Regression - Themes', () => {
  test('light theme - default size', async ({ page }) => {
    const loader = page.locator(
      '.demo-section:has-text("4. Web Component - Themes") .loader-container:has(cat-loader[theme="light"])'
    );
    await expect(loader).toHaveScreenshot('theme-light-default.png');
  });

  test('dark theme - default size', async ({ page }) => {
    const loader = page.locator(
      '.demo-section:has-text("4. Web Component - Themes") .loader-container:has(cat-loader[theme="dark"])'
    );
    await expect(loader).toHaveScreenshot('theme-dark-default.png');
  });

  test('auto theme - default size', async ({ page }) => {
    const loader = page.locator(
      '.demo-section:has-text("4. Web Component - Themes") .loader-container:has(cat-loader[theme="auto"])'
    );
    await expect(loader).toHaveScreenshot('theme-auto-default.png');
  });
});

test.describe('Visual Regression - Sizes', () => {
  test('size 80px', async ({ page }) => {
    const loader = page.locator(
      '.demo-section:has-text("2. Web Component - Different Sizes") .loader-container:has(cat-loader[size="80"])'
    );
    await expect(loader).toHaveScreenshot('size-80px.png');
  });

  test('size 120px', async ({ page }) => {
    const loader = page.locator(
      '.demo-section:has-text("2. Web Component - Different Sizes") .loader-container:has(cat-loader[size="120"])'
    );
    await expect(loader).toHaveScreenshot('size-120px.png');
  });

  test('size 160px', async ({ page }) => {
    const loader = page.locator(
      '.demo-section:has-text("2. Web Component - Different Sizes") .loader-container:has(cat-loader[size="160"])'
    );
    await expect(loader).toHaveScreenshot('size-160px.png');
  });
});

test.describe('Visual Regression - Reduced Motion', () => {
  test('reduced motion mode', async ({ page, context }) => {
    // Set reduced motion preference
    await context.addInitScript(() => {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: (query) => ({
          matches: query === '(prefers-reduced-motion: reduce)',
          media: query,
          onchange: null,
          addListener: () => {},
          removeListener: () => {},
          addEventListener: () => {},
          removeEventListener: () => {},
          dispatchEvent: () => {},
        }),
      });
    });

    await page.reload();
    await page.waitForFunction(() => customElements.get('cat-loader') !== undefined, { timeout: 10000 });
    await page.waitForTimeout(500);

    const loader = page.locator('.demo-section:has-text("1. Web Component - Basic Usage") .loader-container');
    await expect(loader).toHaveScreenshot('reduced-motion.png');
  });
});

test.describe('Visual Regression - Shadow DOM', () => {
  test('shadow DOM mode', async ({ page }) => {
    const loader = page.locator('.demo-section:has-text("6. Web Component - Shadow DOM") .loader-container');
    await expect(loader).toHaveScreenshot('shadow-dom.png');
  });
});

test.describe('Visual Regression - Theme and Size Combinations', () => {
  test('light theme - 80px', async ({ page }) => {
    await page.evaluate(() => {
      const container = document.createElement('div');
      container.id = 'test-visual-light-80';
      container.style.width = '200px';
      container.style.height = '200px';
      container.style.display = 'flex';
      container.style.alignItems = 'center';
      container.style.justifyContent = 'center';
      container.style.background = '#fff';
      document.body.appendChild(container);

      const loader = document.createElement('cat-loader');
      loader.setAttribute('theme', 'light');
      loader.setAttribute('size', '80');
      container.appendChild(loader);
    });

    await page.waitForTimeout(300);
    const container = page.locator('#test-visual-light-80');
    await expect(container).toHaveScreenshot('theme-light-size-80px.png');
  });

  test('dark theme - 120px', async ({ page }) => {
    await page.evaluate(() => {
      const container = document.createElement('div');
      container.id = 'test-visual-dark-120';
      container.style.width = '250px';
      container.style.height = '250px';
      container.style.display = 'flex';
      container.style.alignItems = 'center';
      container.style.justifyContent = 'center';
      container.style.background = '#000';
      document.body.appendChild(container);

      const loader = document.createElement('cat-loader');
      loader.setAttribute('theme', 'dark');
      loader.setAttribute('size', '120');
      container.appendChild(loader);
    });

    await page.waitForTimeout(300);
    const container = page.locator('#test-visual-dark-120');
    await expect(container).toHaveScreenshot('theme-dark-size-120px.png');
  });

  test('light theme - 160px', async ({ page }) => {
    await page.evaluate(() => {
      const container = document.createElement('div');
      container.id = 'test-visual-light-160';
      container.style.width = '300px';
      container.style.height = '300px';
      container.style.display = 'flex';
      container.style.alignItems = 'center';
      container.style.justifyContent = 'center';
      container.style.background = '#fff';
      document.body.appendChild(container);

      const loader = document.createElement('cat-loader');
      loader.setAttribute('theme', 'light');
      loader.setAttribute('size', '160');
      container.appendChild(loader);
    });

    await page.waitForTimeout(300);
    const container = page.locator('#test-visual-light-160');
    await expect(container).toHaveScreenshot('theme-light-size-160px.png');
  });

  test('dark theme - 160px', async ({ page }) => {
    await page.evaluate(() => {
      const container = document.createElement('div');
      container.id = 'test-visual-dark-160';
      container.style.width = '300px';
      container.style.height = '300px';
      container.style.display = 'flex';
      container.style.alignItems = 'center';
      container.style.justifyContent = 'center';
      container.style.background = '#000';
      document.body.appendChild(container);

      const loader = document.createElement('cat-loader');
      loader.setAttribute('theme', 'dark');
      loader.setAttribute('size', '160');
      container.appendChild(loader);
    });

    await page.waitForTimeout(300);
    const container = page.locator('#test-visual-dark-160');
    await expect(container).toHaveScreenshot('theme-dark-size-160px.png');
  });
});
