import cucumber = require("@cucumber/cucumber");
import { getPage } from "../../corelib/corelib.spec";
import { requiredEnv } from "../../utils/environment";
import LoginPage from "../Pages/loginpage";

const { Given, When, Then } = cucumber;
let loginPage: LoginPage | undefined;

function getLoginPage(): LoginPage {
	if (!loginPage) {
		const page = getPage();
		if (!page) {
			throw new Error("Browser page is not initialized");
		}
		loginPage = new LoginPage(page);
	}
	return loginPage;
}

Given("User is on main page", async function () {
	const page = getPage();
	if (!page) {
		throw new Error("Browser page is not initialized");
	}
	loginPage = new LoginPage(page);
	await loginPage.goToLoginPage();
});

When("user enter valid username and password for login", async function () {
	await getLoginPage().enterCredentials(
		requiredEnv("EMAIL"),
		requiredEnv("PASSWORD")
	);
});

Then("Click on login button", async function () {
	await getLoginPage().clickLoginButton();
});
