import { chromium } from '@playwright/test';
import fs from 'fs';

export default async function globalSetup() {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto('https://automationexercise.com/login');

    await page.fill('[data-qa="login-email"]', process.env.LOGINMAIL!);
    await page.fill('[data-qa="login-password"]', process.env.LOGINPASS!);
    await page.click('[data-qa="login-button"]');

    await page.waitForSelector('text=Logged in as');

    fs.mkdirSync('playwright/.auth', { recursive: true });

    await page.context().storageState({
        path: 'playwright/.auth/user.json',
    });

    await browser.close();
}