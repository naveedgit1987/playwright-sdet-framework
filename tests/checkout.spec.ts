import { test, expect } from '@playwright/test';

test('user can complete checkout', async ({ page }) => {
await page.goto('https://www.saucedemo.com/');
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Password').fill('secret_sauce');
await page.getByRole('button', { name: 'Login' }).click();

await page.getByRole('button', { name: 'Add to cart' }).first().click();
await page.getByTestId('shopping-cart-link').click();
await page.getByRole('button', { name: 'Checkout' }).click();

await page.getByPlaceholder('First Name').fill('Naveed');
await page.getByPlaceholder('Last Name').fill('Ahmed');
await page.getByPlaceholder('Zip/Postal Code').fill('OL1 1AA');
await page.getByRole('button', { name: 'Continue' }).click();

await page.getByRole('button', { name: 'Finish' }).click();

await expect(page.getByText('Thank you for your order!')).toBeVisible();
});