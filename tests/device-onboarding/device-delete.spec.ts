import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('mdahiya9728+1@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Airpro#123');
  await page.locator('span').nth(1).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('link', { name: 'Device', exact: true }).click();
  await page.getByRole('link', { name: 'Access Point' }).click();
  await page.getByRole('button', { name: 'All' }).click();
  await page.locator('#nb-option-6').click();
  await page.getByRole('row', { name: 'Press Space to toggle row selection (unchecked) SN45632 AirproTest Invalid date' }).getByLabel('Press Space to toggle row').check();
  await page.getByRole('button', { name: 'Bulk Actions' }).click();
  await page.getByText('Deleted Selected').click();
  await page.getByRole('button', { name: 'Keep It' }).click();
});