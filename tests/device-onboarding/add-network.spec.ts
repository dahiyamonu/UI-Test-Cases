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
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('textbox', { name: 'Network Name *' }).click();
  await page.getByRole('textbox', { name: 'Network Name *' }).fill('AirproTest1');
  await page.getByRole('button', { name: 'Select network type' }).click();
  await page.getByText('Cloud + AP').click();
  await page.getByText('Select a Timezone').click();
  await page.getByText('(GMT -01:00) GMT+').click();
  await page.getByRole('button', { name: 'Select a scenario' }).click();
  await page.locator('text=Education').last().click();
  await page.getByRole('textbox', { name: 'Default SSID *' }).click();
  await page.getByRole('textbox', { name: 'Default SSID *' }).fill('SN32412367');
  await page.getByRole('button', { name: 'Create' }).click();
  await page.getByRole('link', { name: 'Dashboard' }).click();
  await page.getByRole('link', { name: 'Networks' }).click();
});