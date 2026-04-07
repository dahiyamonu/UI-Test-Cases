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
  await page.getByRole('link', { name: 'Radio Planning' }).click();
  await page.getByRole('button', { name: 'All' }).click();
  await page.getByText('AirproTest21').click();
  await page.locator('.toggle-switcher').first().click();
  await page.getByRole('button', { name: 'Save' }).first().click();
  await page.getByRole('button', { name: '11NA_11AC_11AX' }).click();
  await page.getByText('11AX', { exact: true }).click();
  await page.getByRole('button', { name: '80' }).click();
  await page.locator('#nb-option-24').click();
  await page.locator('div:nth-child(2) > app-airpro-card-layout > nb-card > nb-card-body > div > div:nth-child(3) > .col-sm-6.ng-untouched > .ng-untouched > .custom-select-container > .custom-select-trigger').click();
  await page.locator('.cs-chevron.cs-rotated > .eva > g > g > rect').click();
  await page.locator('div:nth-child(2) > app-airpro-card-layout > nb-card > nb-card-body > div > div:nth-child(3) > .col-sm-6.ng-untouched > .ng-untouched > .custom-select-container > .custom-select-trigger').click();
  await page.locator('div:nth-child(2) > app-airpro-card-layout > nb-card > nb-card-footer > .d-flex').click();
});