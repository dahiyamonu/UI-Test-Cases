import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByRole('textbox', { name: 'Email address:' }).dblclick();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('mdahiya9728+1@gmail.com');
  await page.getByRole('link', { name: 'Forgot Password?' }).click();
  await page.getByRole('textbox', { name: 'Enter your email address:' }).click();
  await page.getByRole('textbox', { name: 'Enter your email address:' }).fill('mdahiya9728+1@gmail.com');
  await page.getByRole('button', { name: 'Request password' }).click();
  await page.getByRole('link', { name: 'Back to Log In' }).click();
});