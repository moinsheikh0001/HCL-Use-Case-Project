import { expect, Page } from "@playwright/test";
import { click, fill } from "../../utils/actions";
import { requiredEnv } from "../../utils/environment";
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
        const email = requiredEnv("EMAIL");
        const password = requiredEnv("PASSWORD");
        await fill(this.locators.emailInput, email);
        await fill(this.locators.passwordInput, password);
        await fill(this.locators.repeatPasswordInput, password);
    }

    async selectSecurityQuestion() {
        await this.page.waitForTimeout(5000);
        await this.locators.securityQuestionDropdown.click();
        await expect(this.locators.securityQuestionOption).toBeVisible({ timeout: 15_000 });
        await this.locators.securityQuestionOption.click();
    }

    async enterSecurityAnswer() {
        await fill(this.locators.securityAnswerInput, requiredEnv("SECURITY_ANSWER"));
    }

    async clickRegisterButton() {
        await this.locators.registerButton.click();
    }
}