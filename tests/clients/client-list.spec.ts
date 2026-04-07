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
  await page.getByRole('link', { name: 'Client List' }).click();
  await page.getByRole('button', { name: 'All' }).click();
  await page.getByText('AirproTest', { exact: true }).click();
  await page.getByRole('button', { name: 'ONLINE' }).click();
  await page.locator('#cdk-overlay-1').getByRole('button', { name: 'ONLINE' }).click();
  await page.getByRole('button', { name: 'HISTORY' }).click();
  await page.getByRole('button', { name: 'days (Apr 01 - Apr 07)' }).click();
  await page.getByRole('button', { name: '30 days' }).click();
});