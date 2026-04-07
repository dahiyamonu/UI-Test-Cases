import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('mdahiya9728+1@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Airpro#123');
  await page.locator('span').nth(1).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('link', { name: 'Firmware' }).click();
  await page.getByRole('checkbox', { name: 'Press Space to toggle row' }).check();
  await page.locator('.eva.eva-cloud-upload-outline > g > g > path').first().click();
  await page.getByRole('button', { name: 'Select Network for AP list' }).click();
  await page.getByText('AirproTest', { exact: true }).click();
  await page.getByRole('row', { name: 'Press Space to toggle row selection (unchecked) AirproTest OPT2 SN45632 Not' }).getByLabel('Press Space to toggle row').check();
  await page.getByRole('button', { name: 'Upload' }).click();
  await page.getByRole('button', { name: 'Yes, Upload It' }).click();
  await page.locator('nb-card-header').filter({ hasText: 'Firmware Upload - airos-mt76-' }).locator('button').click();
});