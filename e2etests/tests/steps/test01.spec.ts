import cucumber = require("@cucumber/cucumber");
const { When, Then } = cucumber;

import { getPage } from "../../corelib/corelib.spec";
import LoginPage from "../Pages/loginpage";

When('user enter login page', async function () {
    const page = getPage();
    if (!page) {
        throw new Error("Browser page is not initialized");
    }
    const loginPage = new LoginPage(page);
    await loginPage.loginToApp();
    console.log('user enter login details');
});

Then('Login Should be successful', function () {
    console.log('Login Should be successful');
});



