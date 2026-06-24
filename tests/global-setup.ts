import { chromium } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

export default async function globalSetup() {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    const baseURL = process.env.URL || 'https://automationexercise.com';
    const loginEmail = process.env.LOGINMAIL || 'jameshamby@yopmail.com';
    const loginPass = process.env.LOGINPASS || 'Pass123!';

    await page.goto(`${baseURL}/login`);

    await page.fill('input[data-qa="login-email"]', loginEmail);
    await page.fill('input[data-qa="login-password"]', loginPass);
    await page.click('button[data-qa="login-button"]');

    await page.context().storageState({
        path: 'playwright/.auth/user.json'
    });

    await browser.close();
}