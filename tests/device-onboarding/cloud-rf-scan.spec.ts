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
  await page.locator('.ag-cell.ag-cell-not-inline-editing.ag-cell-normal-height.ag-column-last > .ag-cell-wrapper > .ag-cell-value > .ng-star-inserted > .d-flex > .clickable-cell > .eva > g > g > rect').click();
  await page.getByRole('button', { name: 'Initiate RF Scan' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.locator('.close-btn').click();
});