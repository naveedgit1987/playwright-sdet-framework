import { test, expect } from '@playwright/test';


test('get booking gets 200', async ({ page }) => {

  const response = await page.request.get('https://www.saucedemo.com/');
  expect(response.status()).toBe(200);
});