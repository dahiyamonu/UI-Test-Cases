import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('mdahiya9728+1@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Airpro#123');
  await page.locator('span').nth(1).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('link', { name: 'Clients' }).click();
  await page.getByRole('link', { name: 'Client Rate Limit' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('button', { name: 'Select Network' }).click();
  await page.getByText('AirproTest', { exact: true }).click();
  await page.getByRole('button', { name: 'Select Device' }).click();
  await page.getByText('SN45632').click();
//   await page.getByRole('button', { name: 'Select Client MAC' }).click();
//   await page.getByText('---------').click();
  await page.getByRole('spinbutton', { name: 'Uplink Rate (kbps) *' }).click();
  await page.getByRole('spinbutton', { name: 'Uplink Rate (kbps) *' }).fill('1000');
  await page.getByRole('spinbutton', { name: 'Downlink Rate (kbps) *' }).click();
  await page.getByRole('spinbutton', { name: 'Downlink Rate (kbps) *' }).fill('1000');
  await page.getByRole('button', { name: 'APPLY RATE LIMIT' }).click();
  await page.locator('nb-card-header').filter({ hasText: 'Client Rate Limit' }).locator('button').click();
});