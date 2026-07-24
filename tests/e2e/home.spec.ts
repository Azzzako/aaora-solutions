import { test, expect } from '@playwright/test';

test.describe('home page', () => {
  test('responds 200 with html content-type', async ({ request }) => {
    const response = await request.get('/');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');
  });

  test('renders all expected sections', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#top')).toBeVisible();
    await expect(page.locator('#services')).toBeVisible();
    await expect(page.locator('#customers')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();
  });

  test('hero contains the headline', async ({ page }) => {
    await page.goto('/');

    const h1 = page.locator('h1').first();
    await expect(h1).toBeVisible();
    await expect(h1).toContainText('Ingeniería');
  });

  test('marquee element is in the DOM', async ({ page }) => {
    await page.goto('/');

    const marquee = page.locator('.marquee-track');
    await expect(marquee).toBeVisible();

    const itemCount = await marquee.locator('> div').count();
    expect(itemCount).toBeGreaterThan(0);
  });

  test('dark theme attribute applies dark-mode CSS variables', async ({ page }) => {
    await page.goto('/');

    await page.evaluate(() => {
      document.documentElement.dataset.theme = 'dark';
    });

    const paperColor = await page.evaluate(() =>
      window.getComputedStyle(document.documentElement).getPropertyValue('--color-paper').trim(),
    );

    expect(paperColor).toBe('#050811');
  });

  test('theme toggle button is present', async ({ page }) => {
    await page.goto('/');

    const toggle = page.locator('[data-theme-toggle]');
    await expect(toggle).toBeVisible();
    expect(await toggle.count()).toBe(1);
  });

  test('CTA form inputs are accessible', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#contact input[type="text"]')).toBeVisible();
    await expect(page.locator('#contact input[type="email"]')).toBeVisible();
    await expect(page.locator('#contact textarea')).toBeVisible();
  });
});
