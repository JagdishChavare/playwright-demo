
import { test, expect } from "playwright/test";

test.describe("Products API Tests", () => {

    test('GET All Products List API should return all products', async ({ request }) => {

        const response = await request.get('https://automationexercise.com/api/productsList');

        expect(response.status()).toBe(200);

        expect(response.ok()).toBeTruthy();

        const responseBody = await response.json();

        expect(responseBody).toHaveProperty('products');

        expect(Array.isArray(responseBody.products)).toBeTruthy();

        expect(responseBody.products.length).toBeGreaterThan(0);

        const firstProduct = responseBody.products[0];
        expect(firstProduct).toHaveProperty('id');
        expect(firstProduct).toHaveProperty('name');
        expect(firstProduct).toHaveProperty('price');
        expect(firstProduct).toHaveProperty('brand');
        expect(firstProduct).toHaveProperty('category');

        console.log(
            `Total Products: ${responseBody.products.length}`
        );

    })

})
