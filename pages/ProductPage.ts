import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {
  readonly page: Page;

  // Locators
  readonly productsLink: Locator;
  readonly allProductsHeading: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartLink: Locator;
  readonly cartLink: Locator;
  readonly cartRows: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsHeading: Locator;
  readonly addToCartButtons: Locator;

  constructor(page: Page) {
    this.page = page;

    this.productsLink = page.getByRole('link', { name: ' Products' });
    this.allProductsHeading = page.locator('h2.title:has-text("All Products")');
    this.continueShoppingButton = page.locator('button:has-text("Continue Shopping")');
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
    this.cartRows = page.locator('tr[id^="product-"]');
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsHeading = page.locator('h2.title:has-text("Searched Products")');
    this.addToCartButtons = page.locator('.features_items .productinfo .add-to-cart');
    this.cartLink = page.getByRole('link', { name: ' Cart' });

  }

  async clickProducts() {
    await this.productsLink.click();
  }

  async verifyAllProductsPageVisible() {
    await expect(this.allProductsHeading).toBeVisible();
  }

  async hoverAndAddToCart(index: number) {
    const product = this.page.locator('.single-products').nth(index);
    await product.scrollIntoViewIfNeeded();
    await product.hover();
    const addButton = product.locator('.product-overlay .add-to-cart');
    await addButton.waitFor({ state: 'visible' });
    await addButton.click();
  }

  async clickContinueShopping() {
    await this.continueShoppingButton.click();
  }

  async clickViewCart() {
    await this.viewCartLink.click();
  }
  async clickCart() {
    await this.cartLink.click();
  }
  async verifyProductsInCart(count: number) {
    await expect(this.cartRows).toHaveCount(count);
  }

  async verifyProductDetails(index: number, name: string, price: string, quantity: string, total: string) {
    const row = this.cartRows.nth(index);
    await expect(row.locator('.cart_description h4 a')).toHaveText(name);
    await expect(row.locator('.cart_price p')).toHaveText(price);
    await expect(row.locator('.cart_quantity button')).toHaveText(quantity);
    await expect(row.locator('.cart_total p')).toHaveText(total);
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async verifySearchedProductsVisible() {
    await expect(this.searchedProductsHeading).toBeVisible();
    await expect(this.addToCartButtons).not.toHaveCount(0);
  }

  async addAllSearchedProductsToCart() {
    const count = await this.addToCartButtons.count();
    for (let i = 0; i < count; i++) {
      await this.addToCartButtons.nth(i).click();
      await this.clickContinueShopping();
    }
  }

  async verifyProductInCart(productName: string) {
    const productsInCart = this.cartRows.locator('.cart_description h4 a');
    await expect(productsInCart.filter({ hasText: productName })).toBeVisible();
  }
}
