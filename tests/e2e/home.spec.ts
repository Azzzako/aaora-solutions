import { test, expect } from '@playwright/test';

test.describe('home page smoke', () => {
  test('returns 200 and renders hero copy', async ({ page }) => {
    const response = await page.goto('/');

    expect(response?.status()).toBe(200);
    expect(response?.headers()['content-type']).toContain('text/html');

    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Ingeniería que/i);
  });

  test('renders all webq-inspired sections', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#top')).toBeVisible();
    await expect(page.locator('#services')).toBeVisible();
    await expect(page.locator('#customers')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();
  });

  test('marquee ticker is present and animating', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');

    const marquee = page.locator('.marquee-track');
    await expect(marquee).toBeVisible();

    const animationName = await marquee.evaluate((el) => window.getComputedStyle(el).animationName);

    expect(animationName).toBe('marquee');
  });

  test('no server-side rendering errors in console', async ({ page }) => {
    const errors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    expect(errors).not.toContain(
      expect.stringMatching(/stringifyChunk|Cannot read properties of undefined/),
    );
  });

  test('light/dark toggle updates theme attribute', async ({ page }) => {
    await page.goto('/');

    const initialTheme = await page.evaluate(() => document.documentElement.dataset.theme);

    await page.click('[data-theme-toggle]');
    const newTheme = await page.evaluate(() => document.documentElement.dataset.theme);

    expect(newTheme).not.toBe(initialTheme);
    expect(['light', 'dark']).toContain(newTheme);
  });
});
