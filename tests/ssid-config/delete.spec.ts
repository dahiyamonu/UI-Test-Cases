import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('mdahiya9728+1@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Airpro#123');
  await page.locator('span').nth(1).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('link', { name: 'Wireless' }).click();
  await page.getByRole('link', { name: 'Basic' }).click();
  await page.locator('.eva.eva-trash-2-outline > g > g > rect').first().click();
  await page.getByRole('button', { name: 'Keep It' }).click();
  await page.locator('.eva.eva-trash-2-outline > g > g > rect').first().click();
  await page.getByRole('button', { name: 'Yes, Delete It' }).click();
});