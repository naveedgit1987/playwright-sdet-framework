import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async checkout() {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
  }

  async addItemToCart(index: number) {
    await this.page.getByRole('button', { name: 'Add to cart' }).nth(index).click();
  }

  async goToCart() {
    await this.page.getByTestId('shopping-cart-link').click();
  }
}
