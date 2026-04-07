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
  await page.getByText('AirproTest', { exact: true }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('textbox', { name: 'Serial Number' }).click();
  await page.getByRole('textbox', { name: 'Serial Number' }).fill('SN67895');
  await page.getByRole('textbox', { name: 'Alias (Optional)' }).click();
  await page.getByRole('textbox', { name: 'Alias (Optional)' }).fill('opt3');
  await page.getByRole('button', { name: 'Add 1 Device(s)' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('link', { name: 'Paste Data' }).click();
  await page.getByText('Paste Serial Number and Alias Data Parse and Populate Manual Entry Pasting data').click();
  await page.getByRole('textbox', { name: 'Paste data here (e.g., SN123' }).fill('SN678324619\tOPT4');
  await page.getByRole('button', { name: 'Parse and Populate Manual' }).click();
});