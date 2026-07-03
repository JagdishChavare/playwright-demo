import { link } from "node:fs";
import { Page, Locator } from "playwright";
import { expect } from "playwright/test";

export class ProductDetails {

    readonly page: Page;
    readonly productsList: Locator;
    readonly firstProduct: Locator;
    readonly productName: Locator;
    readonly category: Locator;
    readonly price: Locator;
    readonly availability: Locator;
    readonly condition: Locator;
    readonly brand: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productsList = page.locator('.features_items');
        this.firstProduct = page.getByRole("link", { name: "View Product" }).first();
        this.productName = page.getByText('Blue Top');
        this.category = page.getByText('Category: Women > Tops');
        this.price = page.getByText('Rs. 500');
        this.availability = page.locator('p').filter({ hasText: "Availability:" });
        this.condition = page.locator('p').filter({ hasText: "Condition:" });
        this.brand = page.locator('p').filter({ hasText: "Brand:" });

    }

    async allProductList() {

        await this.productsList.click();
    }
    async verifyFirstProduct() {
        await this.firstProduct.click();
        await expect(this.productName).toBeVisible(); // 
        await expect(this.category).toBeVisible();
        await expect(this.availability).toContainText('In Stock');
        await expect(this.condition).toContainText('New');
        await expect(this.brand).toContainText('Polo');
    }


}