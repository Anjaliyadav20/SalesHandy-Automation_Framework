const { test } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const OTPPage = require('../../pages/OTPPage');
const DashboardPage = require('../../pages/DashboardPage');

const AccountManager = require('../../helpers/AccountManager');
const OTPHelper = require('../../helpers/OTPHelper');

const accountTypes = ['personal'];

for (const accountType of accountTypes) {

    test(`Login with ${accountType} Account`, async ({ page }) => {

        const loginPage = new LoginPage(page);
        const otpPage = new OTPPage(page);
        const dashboardPage = new DashboardPage(page);

        const account = AccountManager.getAccount(accountType);

        console.log(`\n========== LOGIN : ${accountType.toUpperCase()} ==========`);

        // Open Login Page
        await loginPage.open();

        // Verify Login Page
        await loginPage.verifyLoginPage();

        // Login using Email & Password
        await loginPage.login(
            account.email,
            account.password
        );

        console.log("Login button clicked.");

        // Wait until OTP screen is displayed
        await otpPage.verifyOTPPage();

        console.log("OTP page opened.");

        // Give Gmail a few seconds to receive the latest OTP
        await page.waitForTimeout(5000);

        // Read OTP from Gmail
        const otp = await OTPHelper.getOTP();

        console.log(`OTP Received : ${otp}`);

        // Enter OTP
        await otpPage.verifyOTP(otp);

        console.log("OTP entered successfully.");

        // Validate dashboard based on account type
        await dashboardPage.validatePersonalLoginDashboard();

        console.log(`${accountType} login successful.`);

    });

}