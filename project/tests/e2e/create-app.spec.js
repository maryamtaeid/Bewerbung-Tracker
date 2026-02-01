import { test, expect } from '@playwright/test';

test('add application flow', async ({ page }) => {
  await page.goto('/');
  await page.click('#openAddBtn');
  await page.fill('#company', 'TestCo');
  await page.fill('#position', 'Developer');
  await page.click('button[type="submit"]');

  // After submit the modal closes and card should appear
  const list = page.locator('#applicationsList');
  await expect(list).toContainText('TestCo');
  await expect(list).toContainText('Developer');
});
