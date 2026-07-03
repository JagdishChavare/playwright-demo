import { Page, Locator, expect } from '@playwright/test';

export class ContactUs {
    readonly page: Page;

    readonly ContactUsLink: Locator;
    readonly getInTouch: Locator
    readonly NameInput: Locator;
    readonly EmailInput: Locator;
    readonly SubjectInput: Locator;
    readonly MessageInput: Locator;
    readonly UploadFile: Locator;
    readonly SubmitButton: Locator;
    readonly SuccessMessage: Locator;


    constructor(page: Page) {
        this.page = page;

        this.ContactUsLink = page.getByRole('link', { name: 'Contact us' });
        this.getInTouch = page.getByText("GET IN TOUCH");
        this.NameInput = page.getByRole('textbox', { name: 'Name' });
        this.EmailInput = page.getByPlaceholder("Email", { exact: true });
        this.SubjectInput = page.getByRole('textbox', { name: 'Subject' });
        this.MessageInput = page.getByRole('textbox', { name: 'Message' });
        this.UploadFile = page.locator("[name='upload_file']");
        this.SubmitButton = page.getByRole('button', { name: 'Submit' });
        this.SuccessMessage = page.locator('#contact-page').getByText('Success! Your details have been submitted successfully.');
    }


    async clickContactUs() {
        await this.ContactUsLink.click();
    }
    async getInTouchText() {
        await expect(this.getInTouch).toBeVisible();

    }
    async fillContactForm(name: string, email: string, subject: string, message: string) {
        await this.NameInput.fill(name);
        await this.EmailInput.fill(email);
        await this.SubjectInput.fill(subject);
        await this.MessageInput.fill(message);
    }

    async uploadFile(filePath: string) {
        await this.UploadFile.setInputFiles(filePath);
    }

    async submitContactForm() {
        this.page.once('dialog', async dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            await this.page.waitForTimeout(2000);
            dialog.accept();
        });
        await this.SubmitButton.click();
        console.log(this.page.url());
        await this.page.screenshot({ path: 'after-submit.png', fullPage: true });
    }

    async verifySuccessMessage() {
        const successMessage = this.page.getByText('Success! Your details have been submitted successfully.').first();
        await expect(successMessage).toBeVisible();
    }
}
