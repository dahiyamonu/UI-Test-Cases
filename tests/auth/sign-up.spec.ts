import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/register');
  await page.getByRole('textbox', { name: 'First Name *' }).click();
  await page.getByRole('textbox', { name: 'First Name *' }).fill('Mandeep');
  await page.getByRole('textbox', { name: 'Last Name *' }).click();
  await page.getByRole('textbox', { name: 'Last Name *' }).fill('Dahiya');
  await page.getByRole('textbox', { name: 'Email Address *' }).click();
  await page.getByRole('textbox', { name: 'Email Address *' }).fill('mdahiya9728+3@gmail.com');
  await page.getByRole('textbox', { name: 'Passsword *', exact: true }).click();
  await page.getByRole('textbox', { name: 'Passsword *', exact: true }).fill('Airpro#123');
  await page.getByRole('textbox', { name: 'Confirm Passsword *' }).click();
  await page.getByRole('textbox', { name: 'Confirm Passsword *' }).fill('Airpro#123');
  await page.getByRole('textbox', { name: 'Phone Number *' }).click();
  await page.getByRole('textbox', { name: 'Phone Number *' }).fill('+91 9728 0967 29');
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('mdahiya9728+3@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Airpro#123');
  await page.locator('span').nth(1).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByText('MD').click();
  await page.getByTitle('Log out').click();
});