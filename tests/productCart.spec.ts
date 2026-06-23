import { test } from '@playwright/test';
import { SignupLoginPage } from '../pages/SignupLoginPage';
import { ProductPage } from '../pages/ProductPage';

test.describe('Add Products to Cart', () => {

  test.use({ storageState: { cookies: [], origins: [] } });
  test('Add two products and verify cart details', async ({ page }) => {
    const loginPage = new SignupLoginPage(page);
    const productPage = new ProductPage(page);

    await test.step('1. Launch browser & 2. Navigate to url', async () => {
      await loginPage.navigate();
    });

    await test.step('3. Verify that home page is visible successfully', async () => {
      await loginPage.verifyHomePageIsVisible();
    });

    await test.step('4. Click "Products" button', async () => {
      await productPage.clickProducts();
      await productPage.verifyAllProductsPageVisible();
    });

    await test.step('5. Hover over first product and click "Add to cart"', async () => {
      await productPage.hoverAndAddToCart(0);
    });

    await test.step('6. Click "Continue Shopping" button', async () => {
      await productPage.clickContinueShopping();
    });

    await test.step('7. Hover over second product and click "Add to cart"', async () => {
      await productPage.hoverAndAddToCart(1);
    });

    await test.step('8. Click "View Cart" button', async () => {
      await productPage.clickViewCart();
    });

    await test.step('9. Verify both products are added to Cart', async () => {
      await productPage.verifyProductsInCart(2);
    });

    await test.step('10. Verify their prices, quantity and total price', async () => {
      // Verifying first product details
      await productPage.verifyProductDetails(0, 'Blue Top', 'Rs. 500', '1', 'Rs. 500');
      // Verifying second product details
      await productPage.verifyProductDetails(1, 'Men Tshirt', 'Rs. 400', '1', 'Rs. 400');
    });
  });
});
