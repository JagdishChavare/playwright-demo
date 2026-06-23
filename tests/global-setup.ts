import { chromium } from '@playwright/test';

export default async function globalSetup() {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto('https://automationexercise.com/login');

    await page.fill('input[data-qa="login-email"]', 'jameshamby@yopmail.com');
    await page.fill('input[data-qa="login-password"]', 'Pass123!');
    await page.click('button[data-qa="login-button"]');

    await page.context().storageState({
        path: 'playwright/.auth/user.json'
    });

    await browser.close();
}