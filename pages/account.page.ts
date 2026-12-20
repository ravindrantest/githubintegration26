import { expect, type Locator, type Page } from '@playwright/test';

export class AccountPage {
  readonly accountName: Locator;
  readonly industry: Locator;
  readonly description: Locator;
  readonly numberEmployees: Locator;
  readonly createAccountForm: Locator;

  constructor(private readonly page: Page) {
    this.accountName = page.locator('#accountName');
    this.industry = page.locator('#createAccountForm_industryEnumId, [name="industryEnumId"]');
    this.description = page.locator('#createAccountForm_description, [name="description"]');
    this.numberEmployees = page.locator('#createAccountForm_numberEmployees, [name="numberEmployees"]');
    this.createAccountForm = page.locator('form#createAccountForm');
  }

  async openCrm(): Promise<void> {
    const crmLink = this.page.getByRole('link', { name: 'CRM/SFA' });
    await expect(crmLink).toBeVisible();
    await crmLink.click();
    await expect(this.page).toHaveTitle(/My Home|opentaps CRM/);
  }

  async openCreateAccountForm(): Promise<void> {
    const createAccountLink = this.page.getByRole('link', { name: 'Create Account' }).first();
    await expect(createAccountLink).toBeVisible();
    await createAccountLink.click();
    await expect(this.page).toHaveTitle(/Create Account/);
  }

  async createAccount(account: { accountName: string; industry: string; description: string; numberEmployees: string }): Promise<void> {
    await expect(this.createAccountForm).toBeVisible();
    await this.accountName.fill(account.accountName);

    if (await this.industry.isVisible()) {
      await this.industry.selectOption({ label: account.industry });
    }

    await this.description.fill(account.description);
    await this.numberEmployees.fill(account.numberEmployees);
    await this.page.locator('input[type="submit"][value="Create Account"]').click();
  }

  async expectAccountCreated(account: { accountName: string }): Promise<void> {
    await expect(this.page).toHaveURL(/\/crmsfa\/control\/viewAccount\?partyId=/);
    await expect(this.page).toHaveTitle(/Account Details/);
    await expect(this.page.getByText(account.accountName, { exact: false }).first()).toBeVisible();
  }

  async submitEmptyAccount(): Promise<void> {
    await expect(this.createAccountForm).toBeVisible();
    await this.accountName.clear();
    await this.page.locator('input[type="submit"][value="Create Account"]').click();
    await expect(this.createAccountForm).toBeVisible();
    await expect(this.accountName).toBeEmpty();
  }
}
