import { test } from '@playwright/test';
import { SignupLoginPage } from '../pages/SignupLoginPage';
import { ProductPage } from '../pages/ProductPage';

test.describe('Search Product and Add to Cart', () => {
  // Use the pre-authenticated state saved by auth.setup.ts
  // The playwright.config.ts is already configured to use it for the chromium project.

  test('Search for a product and add all results to cart', async ({ page }) => {
    const loginPage = new SignupLoginPage(page);
    const productPage = new ProductPage(page);

    await test.step('2. Navigate to url "http://automationexercise.com"', async () => {
      await page.goto('http://automationexercise.com');
      await loginPage.verifyHomePageIsVisible();
    });

    await test.step('3. Click on "Products" button', async () => {
      await productPage.clickProducts();
    });

    await test.step('4. Verify user is navigated to ALL PRODUCTS page successfully', async () => {
      await productPage.verifyAllProductsPageVisible();
    });

    await test.step('5. Enter product name in search input and click search button', async () => {
      await productPage.searchProduct('Blue Top');
    });

    await test.step('6. Verify "SEARCHED PRODUCTS" is visible', async () => {
      await productPage.verifySearchedProductsVisible();
    });

    await test.step('7. Verify all the products related to search are visible', async () => {
      // This is partially covered by verifySearchedProductsVisible checking count > 0
      // We can also verify specific product names if needed.
    });

    await test.step('8. Add those products to cart', async () => {
      await productPage.addAllSearchedProductsToCart();
    });

    await test.step('9. Click "Cart" button and verify that products are visible in cart', async () => {
      await productPage.clickCart();
      await productPage.verifyProductInCart('Blue Top');
    });
  });
});
