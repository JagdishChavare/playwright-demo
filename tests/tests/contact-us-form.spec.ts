import test, { expect } from "playwright/test";
import { ContactUs } from "../../pages/ContactUs";
import { SignupLoginPage } from "../../pages/SignupLoginPage";



test.describe("Contact us", () => {

    test('Submit contact form', async ({ page }) => {

        const contactPage = new ContactUs(page);

        await test.step("navigate to automationexercise", async () => {
            await page.goto('/');
        })
        await test.step("Verify that home page is visible successfully", async () => {
            const contactPage = new SignupLoginPage(page);
            await contactPage.verifyHomePageIsVisible();
        })
        await test.step("Click on Contact us button", async () => {
            await contactPage.clickContactUs();
        })
        await test.step("Verify that contact us page is visible successfully", async () => {
            await contactPage.getInTouchText();
        })
        await test.step("Fill contact form", async () => {
            await contactPage.fillContactForm("John", "test@yopmail.com", "Hello", "This is a test message");
        })
        await test.step("Upload file", async () => {
            await contactPage.uploadFile("test-data/event banner (1).jfif");
        })
        await test.step("Submit contact form", async () => {
            await contactPage.submitContactForm();
        })
        // await test.step("Verify success message", async () => {
        //     await contactPage.verifySuccessMessage();

        // })
    })
})