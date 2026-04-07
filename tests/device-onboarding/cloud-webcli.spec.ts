import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('ankitdange37+2@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Airpro@123');
  await page.locator('span').nth(1).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('link', { name: 'Device', exact: true }).click();
  await page.getByRole('link', { name: 'Access Point' }).click();
  await page.locator('.clickable-cell > .eva > g > g > rect').first().click();
  await page.getByRole('listitem').filter({ hasText: 'General' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Connectivity' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Running Status' }).click();
  await page.locator('nb-list-item').filter({ hasText: 'Client' }).click();
  await page.getByRole('listitem').filter({ hasText: 'WLAN' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Wireless Security...' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Web CLI' }).click();
  await page.locator('input[name="currentCommand"]').click();
  await page.locator('input[name="currentCommand"]').fill('ping -c 5 google.com');
  await page.locator('input[name="currentCommand"]').press('Enter');
  await page.getByRole('button', { name: 'Clear' }).click();
  await page.locator('.close-btn').click();
});