import cucumber = require("@cucumber/cucumber");
import { getPage } from "../../corelib/corelib.spec";
import RegistrationPage from "../Pages/registrationpage";

const { When } = cucumber;

let registrationPage: RegistrationPage;

When("user click on not yet a customer link", async function () {
    registrationPage = new RegistrationPage(getPage()!);
    await registrationPage.clickNotYetCustomerLink();
});

When("user enter valid username and password", async function () {
    await registrationPage.enterValidUsernameAndPassword();
});

When("user select security question", async function () {
    await registrationPage.selectSecurityQuestion();
});

When("user enter answer for security question", async function () {
    await registrationPage.enterSecurityAnswer();
});

When("user click on register button", async function () {
    await registrationPage.clickRegisterButton();
});