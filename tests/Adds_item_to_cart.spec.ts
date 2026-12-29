import { test, expect } from '@playwright/test';

test('logs successfully', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

await page.getByRole('button', { name: 'Add to cart' }).nth(1).click();

await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');


});

