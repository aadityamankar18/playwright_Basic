import { test, expect } from '@playwright/test';
const LoginPage = require("../pages/loginPage");
const HomePage  = require("../pages/homePage");

test.describe.serial('OrangeHRM Login & Logout Flow', () => {

    let login;
    let homepage;

    test.beforeEach(async ({ page }) => {
        login    = new LoginPage(page);
        homepage = new HomePage(page);

        await login.goto();
    });

    test('should login successfully and reach dashboard', async ({ page }) => {
        await login.loginToApplication();
        await homepage.verifyDashboard();
    });

    test('should show Upgrade tab after login', async ({ page }) => {
        await login.loginToApplication();
        await homepage.verifyUpgradeTab();
    });

    test('should logout and return to login page', async ({ page }) => {
        await login.loginToApplication();
        await homepage.dashboardActions();
        await homepage.verifyLoggedOut();
    });

    test('end-to-end: login, verify dashboard, logout', async ({ page }) => {
        await login.loginToApplication();
        await homepage.verifyDashboard();
        await homepage.verifyUpgradeTab();
        await homepage.dashboardActions();
        await homepage.verifyLoggedOut();
    });

});