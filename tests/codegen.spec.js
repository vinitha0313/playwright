import { test, expect } from '@playwright/test';

test.use({
  viewport: {
    height: 667,
    width: 375
  }
});

test('test', async ({ page }) => {
  await page.goto('https://www.facebook.com/');
  await expect(page.getByRole('img').first()).toBeVisible();
  await page.getByRole('textbox', { name: 'Email address or mobile number' }).click();
  await page.getByRole('textbox', { name: 'Email address or mobile number' }).fill('example');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('password');
  await page.getByRole('button', { name: 'Log in' }).click();
});