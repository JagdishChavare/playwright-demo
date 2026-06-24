import { test as setup, expect } from '@playwright/test';
import { SignupLoginPage } from '../../pages/SignupLoginPage';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
  const loginPage = new SignupLoginPage(page);

  await setup.step('Navigate to Login Page', async () => {
    await page.goto('/login');
  });

  await setup.step('Perform Login', async () => {
    const email = process.env.LOGINMAIL;
    const password = process.env.LOGINPASS;

    if (!email || !password) {
      throw new Error(
        'LOGINMAIL and LOGINPASS environment variables are required. ' +
        'Set them in your .env file or as environment variables.'
      );
    }

    await page.locator('input[data-qa="login-email"]').fill(email);
    await page.locator('input[data-qa="login-password"]').fill(password);
    await page.locator('button[data-qa="login-button"]').click();
  });

  await setup.step('Verify Login Success', async () => {
    await expect(page.locator('li:has-text("Logged in as")')).toBeVisible();
  });

  await setup.step('Save Storage State', async () => {
    await page.context().storageState({ path: authFile });
  });
});