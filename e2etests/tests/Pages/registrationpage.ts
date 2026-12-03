import { expect, Page } from "@playwright/test";
import testData = require("../../../test_data.json");
import { click, fill } from "../../utils/actions";
import { createRegistrationPageLocators } from "./registrationpagelocator";

export default class RegistrationPage {
    page: Page;
    locators: ReturnType<typeof createRegistrationPageLocators>;

    constructor(page: Page) {
        this.page = page;
        this.locators = createRegistrationPageLocators(page);
    }

    async clickNotYetCustomerLink() {
    await click(this.locators.notYetCustomerlink);
    await expect(this.locators.userRegistrationHeading).toBeVisible();
    }

    async enterValidUsernameAndPassword() {
        await this.page.waitForTimeout(7000);
        await this.locators.emailInput.click();
        await this.locators.emailInput.fill(testData.Email);
        await this.locators.passwordInput.fill(testData.Password);
        await this.locators.repeatPasswordInput.fill(testData.Password);
    }

    async selectSecurityQuestion() {
        await this.locators.securityQuestionDropdown.click();
        await this.locators.securityQuestionOption.click();
    }

    async enterSecurityAnswer() {
        await this.locators.securityAnswerInput.fill(testData.Security_Answer);
    }

    async clickRegisterButton() {
        await this.locators.registerButton.click();
    }
}