import { expect, type Locator, type Page } from '@playwright/test';

export class LeadPage {
  readonly companyName: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly createLeadForm: Locator;

  constructor(private readonly page: Page) {
    this.companyName = page.locator('#createLeadForm_companyName');
    this.firstName = page.locator('#createLeadForm_firstName');
    this.lastName = page.locator('#createLeadForm_lastName');
    this.email = page.locator('#createLeadForm_primaryEmail');
    this.createLeadForm = page.locator('form#createLeadForm');
  }

  async openCrm(): Promise<void> {
    const crmLink = this.page.getByRole('link', { name: 'CRM/SFA' });
    await expect(crmLink).toBeVisible();
    const href = await crmLink.getAttribute('href');

    if (!href) {
      throw new Error('CRM/SFA link did not provide a navigation URL.');
    }

    await this.page.goto(new URL(href, 'https://leaftaps.com').href);
  }

  async openCreateLeadForm(): Promise<void> {
    const createLeadLink = this.page.getByRole('link', { name: 'Create Lead' }).first();
    await expect(createLeadLink).toBeVisible();
    const href = await createLeadLink.getAttribute('href');

    if (!href) {
      throw new Error('Create Lead link did not provide a navigation URL.');
    }

    await this.page.goto(new URL(href, 'https://leaftaps.com').href);
  }

  async createLead(details: {
    companyName: string;
    firstName: string;
    lastName: string;
    email: string;
  }): Promise<void> {
    await expect(this.createLeadForm).toBeVisible();
    await this.companyName.fill(details.companyName);
    await this.firstName.fill(details.firstName);
    await this.lastName.fill(details.lastName);
    await this.email.fill(details.email);
    await this.page.getByRole('button', { name: 'Create Lead' }).click();
  }

  async expectLeadCreated(details: {
    companyName: string;
    firstName: string;
    lastName: string;
  }): Promise<void> {
    await expect(this.page).toHaveURL(/\/crmsfa\/control\/viewLead\?partyId=/);
    await expect(this.page).toHaveTitle(/View Lead/);
    await expect(this.page.getByText(details.companyName, { exact: false }).first()).toBeVisible();
    await expect(this.page.getByText(details.firstName, { exact: true }).first()).toBeVisible();
    await expect(this.page.getByText(details.lastName, { exact: true }).first()).toBeVisible();
  }
}
