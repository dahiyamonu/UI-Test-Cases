import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('mdahiya9728+1@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Airpro@123');
  await page.locator('span').nth(1).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByText('MS', { exact: true }).click();
  await page.getByTitle('Change Password').click();
  await page.getByRole('textbox', { name: 'Current Password *' }).click();
  await page.getByRole('textbox', { name: 'Current Password *' }).fill('Airpro@123');
  await page.getByRole('textbox', { name: 'New Password *' }).click();
  await page.getByRole('textbox', { name: 'New Password *' }).fill('Airpro#123');
  await page.getByRole('textbox', { name: 'Confirm Password *' }).click();
  await page.getByRole('textbox', { name: 'Confirm Password *' }).fill('Airpro#123');
  await page.getByRole('button', { name: 'Save' }).dblclick();
  await page.getByText('MS').click();
  await page.getByTitle('Log out').click();
});