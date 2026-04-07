import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('mdahiya9728+1@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Airpro#123');
  await page.locator('span').nth(1).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('link', { name: 'Audit' }).click();
  await page.getByRole('link', { name: 'Device Report' }).click();
  await page.getByRole('button', { name: 'View Details (1)' }).click();
  await page.locator('.expansion-indicator > svg > g > g > rect').click();
  await page.getByText('Unknown Error (0 records)').click();
  await page.getByRole('button', { name: 'Close' }).click();
});