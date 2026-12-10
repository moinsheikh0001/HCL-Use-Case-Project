import { Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { requiredEnv } from "../../utils/environment";
import { createLoginPageLocators } from "./loginpagelocator";

export default class LoginPage {

    page: Page;
    locators: ReturnType<typeof createLoginPageLocators>;

    constructor(page: Page) {
        this.page = page;
        this.locators = createLoginPageLocators(page);
    }

    async goToLoginPage() {
        await this.page.goto(requiredEnv("BASE_URL"));
        await this.locators.dismissButton.click();
        console.log('User is on Home Page');
    }

    async loginToApp() {
        await this.page.waitForTimeout(5000);
        await this.locators.accountMenuButton.click();
        await this.page.waitForTimeout(5000);
        await this.locators.loginMenuItem.click();
        await this.page.waitForTimeout(5000);
        await expect(this.locators.loginHeading).toContainText("Login");

    }

    async enterCredentials(email: string, password: string) {
        await this.locators.emailInput.fill(email);
        await this.locators.passwordInput.fill(password);
    }

    async clickLoginButton() {
        await this.locators.loginButton.click();
    }
}