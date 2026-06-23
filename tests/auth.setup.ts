import { test as setup, expect } from '@playwright/test';
import { SignupLoginPage } from '../pages/SignupLoginPage';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
  const loginPage = new SignupLoginPage(page);

  await setup.step('Navigate to Login Page', async () => {
    await page.goto('https://automationexercise.com/login');
  });

  await setup.step('Perform Login', async () => {
    // The user provided specific credentials: jameshamby@yopmail.com / Pass123!
    // Using the existing SignupLoginPage to handle login if it has methods, 
    // or just direct interaction since the existing class might be focused on signup.
    // Looking at SignupLoginPage.ts, it has enterSignupDetails. 
    // Let's use direct interaction for login to be precise with provided creds.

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
