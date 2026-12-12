import { Page } from "@playwright/test";

export const createRegistrationPageLocators = (page: Page) => ({
    notYetCustomerlink: page.getByRole("link", { name: "Not yet a customer?", exact: true }),
    userRegistrationHeading: page.getByRole("heading", { name: "User Registration", exact: true }),
    emailInput: page.getByRole("textbox", { name: "Email address field", exact: true }),
    passwordInput: page.getByRole("textbox", { name: "Field for the password", exact: true }),
    repeatPasswordInput: page.getByRole("textbox", { name: "Field to confirm the password", exact: true }),
    securityQuestionDropdown: page.getByRole("combobox", { name: "Selection list for the security question", exact: true }),
    securityQuestionOption: page.getByRole("option", { name: "Your eldest siblings middle name?", exact: true }),
    securityAnswerInput: page.getByRole("textbox", { name: "Field for the answer to the security question", exact: true }),
    registerButton: page.getByRole("button", { name: "Button to complete the registration", exact: true }).locator("span.mat-mdc-button-touch-target"),
});
