import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {

  await setup.step('Navigate to Login Page', async () => {
    await page.goto('https://automationexercise.com/login');
  });

  await setup.step('Perform Login', async () => {
    await page.locator('input[data-qa="login-email"]').fill('jameshamby@yopmail.com');
    await page.locator('input[data-qa="login-password"]').fill('Pass123!');
    await page.locator('button[data-qa="login-button"]').click();
  });

  await setup.step('Verify Login Success', async () => {
    await expect(page.locator('li:has-text("Logged in as")')).toBeVisible();
  });

  await setup.step('Save Storage State', async () => {
    await page.context().storageState({ path: authFile });
  });
});