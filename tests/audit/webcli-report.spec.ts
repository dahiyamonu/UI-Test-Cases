import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('ankitdange37+2@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Airpro@123');
  await page.locator('span').nth(1).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('link', { name: 'Audit' }).click();
  await page.getByRole('link', { name: 'WebCli' }).click();
  await page.getByRole('button', { name: 'days (Apr 01 - Apr 07)' }).click();
  await page.getByRole('button', { name: '30 days' }).click();
  await page.getByRole('button', { name: 'Select Device' }).click();
  await page.getByText('AIR587BE9248BEA').click();
});