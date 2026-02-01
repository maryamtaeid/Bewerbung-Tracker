import { test, expect } from '@playwright/test';

test.describe('UI rendering via E2E (no fixtures)', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.clear());
    await page.goto('/');
  });

  test('shows empty state (no cards) on first load', async ({ page }) => {
    const list = page.locator('#applicationsList');

    await expect(list.locator('.card')).toHaveCount(0);
  });

  test('renders a card after adding an application', async ({ page }) => {
    await page.click('#openAddBtn');
    await page.fill('#company', 'Acme');
    await page.fill('#position', 'Engineer');
    await page.click('button[type="submit"]');

    const list = page.locator('#applicationsList');
    await expect(list).toContainText('Acme');
    await expect(list).toContainText('Engineer');
    await expect(list.locator('.card')).toHaveCount(1);
  });
});
