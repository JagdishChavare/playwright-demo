import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {

  await setup.step('Navigate to Login Page', async () => {
    await page.goto('https://automationexercise.com/login');
  });

  await setup.step('Perform Login', async () => {
    const loginEmail = process.env.LOGINMAIL || 'jameshamby@yopmail.com';
    const loginPass = process.env.LOGINPASS || 'Pass123!';
    await page.locator('input[data-qa="login-email"]').fill(loginEmail);
    await page.locator('input[data-qa="login-password"]').fill(loginPass);
    await page.locator('button[data-qa="login-button"]').click();
  });

  await setup.step('Verify Login Success', async () => {
    await expect(page.locator('li:has-text("Logged in as")')).toBeVisible();
  });

  await setup.step('Save Storage State', async () => {
    await page.context().storageState({ path: authFile });
  });
});