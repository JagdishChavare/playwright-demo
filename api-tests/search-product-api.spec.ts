import { test, expect } from '@playwright/test';

test.describe('Search Product API Tests', () => {

    test('POST Search Product API should return searched products', async ({ request }) => {

        const response = await request.post(
            'https://automationexercise.com/api/searchProduct',
            {
                form: {
                    search_product: 'top'
                }
            }
        );

        // Validate status code
        expect(response.status()).toBe(200);

        // Get response JSON
        const responseBody = await response.json();

        // Validate response code
        expect(responseBody.responseCode).toBe(200);

        // Validate products key exists
        expect(responseBody).toHaveProperty('products');

        // Validate products array
        expect(Array.isArray(responseBody.products)).toBe(true);

        // Validate search returns products
        expect(responseBody.products.length).toBeGreaterThan(0);


        // Validate first searched product
        const firstProduct = responseBody.products[0];

        expect(firstProduct).toHaveProperty('id');
        expect(firstProduct).toHaveProperty('name');
        expect(firstProduct).toHaveProperty('price');
        expect(firstProduct).toHaveProperty('brand');
        expect(firstProduct).toHaveProperty('category');


        console.log(
            `Search Result Count: ${responseBody.products.length}`
        );

        console.log(
            `First Product: ${firstProduct.name}`
        );

    });

    test('POST Search Product API without search parameter should fail', async ({ request }) => {

        const response = await request.post(
            'https://automationexercise.com/api/searchProduct'
        );

        const body = await response.json();

        expect(response.status()).toBe(200);

        expect(body.responseCode).toBe(400);

    });

});