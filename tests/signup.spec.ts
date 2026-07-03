import { test } from '@playwright/test';
import { SignupLoginPage } from '../pages/SignupLoginPage';
import user from '../test-data/user.json';

test.describe('End-to-End User Signup and Deletion Flow', () => {
  test.use({ storageState: undefined });
  test.beforeEach(async ({ context }) => {
    await context.clearCookies();
  });
  test('User can create, verify, and delete an account successfully', async ({ page }) => {

    // Initialize Page Object
    const app = new SignupLoginPage(page);
    const data = user;

    await test.step('1 & 2. Launch browser and Navigate to url', async () => {
      await app.navigate();
    });

    await test.step('3. Verify that the home page is visible successfully', async () => {
      await app.verifyHomePageIsVisible();
    });

    await test.step("4. Click on 'Signup / Login' button", async () => {
      await app.clickSignupLogin();
    });

    await test.step("5. Verify that 'New User Signup!' text is visible", async () => {
      await app.verifyNewUserSignupHeading();
    });

    await test.step('6 & 7. Enter name and email address, and click Signup', async () => {
      const testName = process.env.NAME as string;
      const baseEmail = (process.env.EMAIL as string).split('@');
      const testEmail = `${baseEmail[0]}+${Date.now()}@${baseEmail[1]}`;
      await app.enterSignupDetails(testName, testEmail);
      await app.clickSignup();
    });

    await test.step('8. Verify that ENTER ACCOUNT INFORMATION is visible', async () => {
      await app.verifyAccountInfoHeading();
    });

    await test.step('9. Fill in account details', async () => {
      const password = process.env.PASSWORD as string;
      await app.fillAccountDetails(password, '12', '7', '1990');
    });

    await test.step('10. Select checkboxes', async () => {
      await app.selectCheckboxes();
    });

    await test.step('11. Fill address details', async () => {
      await app.fillAddressDetails(
        data.FIRST_NAME as string,
        data.LAST_NAME as string,
        data.COMPANY as string,
        data.ADDRESS1 as string,
        data.ADDRESS2 as string,
        data.COUNTRY as string,
        data.STATE as string,
        data.CITY as string,
        data.ZIPCODE as string,
        data.MOBILE as string
      );
    });

    await test.step('12. Click Create Account button', async () => {
      await app.clickCreateAccount();
    });

    await test.step('13. Verify ACCOUNT CREATED! is visible', async () => {
      await app.verifyAccountCreatedHeading();
    });

    await test.step('14. Click Continue button', async () => {
      await app.clickContinueCreated();
    });

    await test.step('15. Verify that "Logged in as" is visible', async () => {
      await app.verifyLoggedInAs(process.env.NAME as string);
    });

    await test.step('16. Click Delete Account button', async () => {
      await app.clickDeleteAccount();
    });

    await test.step('17. Verify ACCOUNT DELETED! is visible and click Continue', async () => {
      await app.verifyAccountDeletedHeading();
      await app.clickContinueDeleted();
    });
  });
});
