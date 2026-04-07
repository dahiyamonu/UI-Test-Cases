import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('mdahiya9728+1@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Airpro#123');
  await page.locator('span').nth(1).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('link', { name: 'Networks' }).click();
  await page.getByText('AirproTest21').click();
  await page.locator('.ag-row-odd > .ag-cell.ag-cell-not-inline-editing.ag-cell-normal-height.ag-column-last > .ag-cell-wrapper > .ag-cell-value > app-airpro-action-cell-renderer > .d-flex > .status-danger > .eva > g > g > rect').first().click();
  await page.getByRole('button', { name: 'Yes, Delete It' }).click();
  await page.getByRole('link', { name: 'Dashboard' }).click();
  await page.getByRole('link', { name: 'Networks' }).click();
});