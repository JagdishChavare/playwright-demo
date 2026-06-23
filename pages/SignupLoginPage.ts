import { Page, Locator, expect } from '@playwright/test';

export class SignupLoginPage {
  readonly page: Page;

  // Home Page Locators
  readonly signupLoginLink: Locator;
  readonly loggedInAsText: Locator;
  readonly deleteAccountLink: Locator;

  // Signup Page Locators
  readonly newUserSignupHeading: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly signupButton: Locator;

  // Account Info Page Locators
  readonly accountInfoHeading: Locator;
  readonly titleRadioMr: Locator;
  readonly passwordInput: Locator;
  readonly daysDropdown: Locator;
  readonly monthsDropdown: Locator;
  readonly yearsDropdown: Locator;
  readonly newsletterCheckbox: Locator;
  readonly optinCheckbox: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly companyInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly countryDropdown: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;
  readonly createAccountButton: Locator;

  // Account Created Page Locators
  readonly accountCreatedHeading: Locator;
  readonly continueButtonCreated: Locator;

  // Account Deleted Page Locators
  readonly accountDeletedHeading: Locator;
  readonly continueButtonDeleted: Locator;

  constructor(page: Page) {
    this.page = page;

    // Home Page
    this.signupLoginLink = page.locator('a[href="/login"]');
    this.loggedInAsText = page.locator('li:has-text("Logged in as")');
    this.deleteAccountLink = page.locator('a[href="/delete_account"]');

    // Signup Page
    this.newUserSignupHeading = page.locator('.signup-form h2');
    this.nameInput = page.locator('input[data-qa="signup-name"]');
    this.emailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');

    // Account Info Page
    this.accountInfoHeading = page.locator('b:has-text("Enter Account Information")');
    this.titleRadioMr = page.locator('#id_gender1');
    this.passwordInput = page.locator('[data-qa="password"]');
    this.daysDropdown = page.locator('[data-qa="days"]');
    this.monthsDropdown = page.locator('[data-qa="months"]');
    this.yearsDropdown = page.locator('[data-qa="years"]');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.optinCheckbox = page.locator('#optin');

    this.firstNameInput = page.locator('[data-qa="first_name"]');
    this.lastNameInput = page.locator('[data-qa="last_name"]');
    this.companyInput = page.locator('[data-qa="company"]');
    this.address1Input = page.locator('[data-qa="address"]');
    this.address2Input = page.locator('[data-qa="address2"]');
    this.countryDropdown = page.locator('[data-qa="country"]');
    this.stateInput = page.locator('[data-qa="state"]');
    this.cityInput = page.locator('[data-qa="city"]');
    this.zipcodeInput = page.locator('[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');

    this.createAccountButton = page.locator('[data-qa="create-account"]');

    // Account Created Page
    this.accountCreatedHeading = page.locator('b:has-text("Account Created!")');
    this.continueButtonCreated = page.locator('[data-qa="continue-button"]');

    // Account Deleted Page
    this.accountDeletedHeading = page.locator('b:has-text("Account Deleted!")');
    this.continueButtonDeleted = page.locator('[data-qa="continue-button"]');
  }

  // --- Home Page Methods ---
  async navigate() {
    const url = process.env.URL as string;
    await this.page.goto(url);
  }

  async verifyHomePageIsVisible() {
    await expect(this.page).toHaveURL(/.*automationexercise.com/);
    const logo = this.page.locator('img[alt="Website for automation practice"]');
    await expect(logo).toBeVisible();
  }

  async clickSignupLogin() {
    await this.signupLoginLink.click();
  }

  async verifyLoggedInAs(username: string) {
    await expect(this.loggedInAsText).toBeVisible();
    await expect(this.loggedInAsText).toContainText(username);
  }

  async clickDeleteAccount() {
    await this.deleteAccountLink.click();
  }

  // --- Signup Page Methods ---
  async verifyNewUserSignupHeading() {
    await expect(this.newUserSignupHeading).toHaveText('New User Signup!');
    await expect(this.newUserSignupHeading).toBeVisible();
  }

  async enterSignupDetails(name: string, email: string) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
  }

  async clickSignup() {
    await this.signupButton.click();
  }

  // --- Account Info Page Methods ---
  async verifyAccountInfoHeading() {
    await expect(this.accountInfoHeading).toBeVisible();
  }

  async fillAccountDetails(password: string, day: string, month: string, year: string) {
    await this.titleRadioMr.check();
    await this.passwordInput.fill(password);
    await this.daysDropdown.selectOption(day);
    await this.monthsDropdown.selectOption(month);
    await this.yearsDropdown.selectOption(year);
  }

  async selectCheckboxes() {
    await this.newsletterCheckbox.check();
    await this.optinCheckbox.check();
  }

  async fillAddressDetails(fiName: string, laName: string, company: string, add1: string, add2: string, country: string, state: string, city: string, zip: string, mobile: string) {
    await this.firstNameInput.fill(fiName);
    await this.lastNameInput.fill(laName);
    await this.companyInput.fill(company);
    await this.address1Input.fill(add1);
    await this.address2Input.fill(add2);
    await this.countryDropdown.selectOption(country);
    await this.stateInput.fill(state);
    await this.cityInput.fill(city);
    await this.zipcodeInput.fill(zip);
    await this.mobileNumberInput.fill(mobile);
  }

  async clickCreateAccount() {
    await this.createAccountButton.click();
  }

  // --- Account Created Methods ---
  async verifyAccountCreatedHeading() {
    await expect(this.accountCreatedHeading).toBeVisible();
  }

  async clickContinueCreated() {
    await this.continueButtonCreated.click();
  }

  // --- Account Deleted Methods ---
  async verifyAccountDeletedHeading() {
    await expect(this.accountDeletedHeading).toBeVisible();
  }

  async clickContinueDeleted() {
    await this.continueButtonDeleted.click();
  }
}
