import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test('logs in to LeafTaps', async ({ page }) => {
  const username = process.env.LEAFTAPS_USERNAME;
  const password = process.env.LEAFTAPS_PASSWORD;

  expect(username, 'LEAFTAPS_USERNAME must be set').toBeTruthy();
  expect(password, 'LEAFTAPS_PASSWORD must be set').toBeTruthy();

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username!, password!);
  await loginPage.expectLoggedIn();
  await expect(page.getByText(/CRM\/SFA|Leads|Contacts/i).first()).toBeVisible();
});
