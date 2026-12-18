import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');
  await page.getByTestId('nav-sign-in').click();
  await page.getByTestId('email').click();
  await page.getByTestId('email').click();
  await page.getByTestId('email').fill('customer2@practicesoftwaretesting.com');
  await page.getByTestId('password').click();
  await page.getByTestId('password').click();
  await page.getByTestId('password').fill('welcome01');
  await page.getByTestId('login-submit').click();
  await expect (page.getByRole('heading', {name: 'My account'})).toBeDisabled();
});