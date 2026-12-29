import { Page } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async addFirstItemToCart() {
    await this.page.getByRole('button', { name: 'Add to cart' }).first().click();
  }

  async addItemToCart(index: number) {
    await this.page.getByRole('button', { name: 'Add to cart' }).nth(index).click();
  }

  async goToCart() {
    await this.page.getByTestId('shopping-cart-link').click();
  }
}
