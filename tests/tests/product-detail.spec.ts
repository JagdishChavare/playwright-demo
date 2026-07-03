import { Page, test, expect } from "@playwright/test";
import { ProductPage } from "../../pages/ProductPage";
import { ProductDetails } from "../../pages/ProductDetails";
import { SignupLoginPage } from "../../pages/SignupLoginPage";

test.describe("Product Details Page", async () => {

    test("Verify Product List and Product Details", async ({ page }) => {

        const signupPage = new SignupLoginPage(page);
        const product = new ProductPage(page);
        const productDetailsPage = new ProductDetails(page);


        await test.step("Navigate to HomePage", async () => {

            await signupPage.navigate();
            await signupPage.verifyHomePageIsVisible();

        })

        await test.step("Navigate to Product Page", async () => {

            await product.clickProducts();
            await product.verifyAllProductsPageVisible();

        })

        await test.step("Verify Product Listing", async () => {

            await productDetailsPage.allProductList();

        })

        await test.step("Verify product Details", async () => {

            await productDetailsPage.verifyFirstProduct();

        })


    })
})