// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://new.cloud.netstream.net.in/auth/login');
//   await page.getByRole('textbox', { name: 'Email address:' }).click();
//   await page.getByRole('textbox', { name: 'Email address:' }).fill('mdahiya9728+1@gmail.com');
//   await page.getByRole('textbox', { name: 'Password:' }).click();
//   await page.getByRole('textbox', { name: 'Password:' }).fill('Airpro#123');
//   await page.locator('span').nth(1).click();
//   await page.getByRole('button', { name: 'Log In' }).click();
//   await page.getByRole('link', { name: 'Networks' }).click();
//   await page.getByText('AirproTest').click();
//   await page.getByRole('gridcell').filter({ hasText: /^$/ }).nth(1).click();
//   await page.getByRole('textbox', { name: 'Network Name *' }).click();
//   await page.getByRole('textbox', { name: 'Network Name *' }).fill('AirproTest');
//   await page.getByRole('button', { name: 'Update' }).click();
//   await page.getByRole('link', { name: 'Dashboard' }).click();
//   await page.getByRole('link', { name: 'Networks' }).click();
// });
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('mdahiya9728+1@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Airpro#123');
  await page.locator('span').nth(1).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('link', { name: 'Networks' }).click();
  await page.getByText('AirproTest21').click();
  await page.locator('.eva.eva-eye-outline > g > g > rect').first().click();
  await page.locator('nb-card-header').filter({ hasText: 'Create Network' }).locator('button').click();
  await page.locator('.eva.eva-edit-outline > g > g > rect').first().click();
  await page.getByRole('textbox', { name: 'Network Name *' }).click();
  await page.getByRole('textbox', { name: 'Network Name *' }).fill('AirproTest');
  await page.getByRole('button', { name: 'Cloud + AP' }).click();
  await page.getByText('AC + Fit AP').click();
  await page.getByRole('button', { name: 'Update' }).click();
  await page.getByRole('link', { name: 'Dashboard' }).click();
  await page.getByRole('link', { name: 'Networks' }).click();
});