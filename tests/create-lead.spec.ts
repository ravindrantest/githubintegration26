import { test, expect } from '@playwright/test';
import { LeadPage } from '../pages/lead.page';
import { LoginPage } from '../pages/login.page';

test('creates and views a lead', async ({ page }) => {
  const username = process.env.LEAFTAPS_USERNAME;
  const password = process.env.LEAFTAPS_PASSWORD;

  expect(username, 'LEAFTAPS_USERNAME must be set').toBeTruthy();
  expect(password, 'LEAFTAPS_PASSWORD must be set').toBeTruthy();

  const stamp = Date.now();
  const lead = {
    companyName: `Acme ${stamp}`,
    firstName: 'Alex',
    lastName: `Test${stamp}`,
    email: `alex${stamp}@example.com`,
  };

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username!, password!);
  await loginPage.expectLoggedIn();

  const leadPage = new LeadPage(page);
  await leadPage.openCrm();
  await leadPage.openCreateLeadForm();
  await leadPage.createLead(lead);
  await leadPage.expectLeadCreated(lead);
});
