import { test, expect } from '@playwright/test';
import { AccountPage } from '../pages/account.page';
import { LoginPage } from '../pages/login.page';

test.describe('PGA-1 Create Account', () => {
  test('creates and views an account', async ({ page }) => {
    const username = process.env.LEAFTAPS_USERNAME;
    const password = process.env.LEAFTAPS_PASSWORD;

    expect(username, 'LEAFTAPS_USERNAME must be set').toBeTruthy();
    expect(password, 'LEAFTAPS_PASSWORD must be set').toBeTruthy();

    const stamp = Date.now();
    const account = {
      accountName: `Account ${stamp}`,
      industry: 'Aerospace',
      description: 'Account created by PGA-1 Playwright automation',
      numberEmployees: '125',
    };

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(username!, password!);
    await loginPage.expectLoggedIn();

    const accountPage = new AccountPage(page);
    await accountPage.openCrm();
    await accountPage.openCreateAccountForm();
    await accountPage.createAccount(account);
    await accountPage.expectAccountCreated(account);
  });

  // test('shows validation and stays on the form when Account Name is missing', async ({ page }) => {
  //   const username = process.env.LEAFTAPS_USERNAME;
  //   const password = process.env.LEAFTAPS_PASSWORD;

  //   expect(username, 'LEAFTAPS_USERNAME must be set').toBeTruthy();
  //   expect(password, 'LEAFTAPS_PASSWORD must be set').toBeTruthy();

  //   const loginPage = new LoginPage(page);
  //   await loginPage.goto();
  //   await loginPage.login(username!, password!);
  //   await loginPage.expectLoggedIn();

  //   const accountPage = new AccountPage(page);
  //   await accountPage.openCrm();
  //   await accountPage.openCreateAccountForm();
  //   await accountPage.submitEmptyAccount();
  // });
});
