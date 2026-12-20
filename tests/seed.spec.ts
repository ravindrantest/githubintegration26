import { test, expect } from '@playwright/test';

test.describe('PGA-1 Create Account', () => {
  test('seed', async ({ page }) => {
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await expect(page.getByRole('heading', { name: 'Leaftaps Login' })).toBeVisible();
  });
});
