const { test } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const SignupPage = require('../../pages/SignupPage');
const OnboardingPage = require('../../pages/OnboardingPage');
const DashboardPage = require('../../pages/DashboardPage');

const AccountManager = require('../../helpers/AccountManager');

const accountTypes = ['business', 'personal', 'client'];

for (const accountType of accountTypes) {

    test(`Signup ${accountType} Account`, async ({ page, context }) => {

        const loginPage = new LoginPage(page);
        const signupPage = new SignupPage(page);
        const onboardingPage = new OnboardingPage(page);
        const dashboardPage = new DashboardPage(page);

        const user = AccountManager.getAccount(accountType);

        console.log(`\n========== ${accountType.toUpperCase()} SIGNUP ==========`);

        // Open Application
        await loginPage.open();

        // Verify Login Page
        await loginPage.verifyLoginPage();

        // Open Signup Page
        await loginPage.clickSignUp();

        // Verify Signup Page
        await signupPage.verifySignupPage();

        // Fill Signup Form
        await signupPage.signup(user);

        // Complete Onboarding
        await onboardingPage.completeOnboarding(accountType);

        // Dashboard Validation
        await dashboardPage.validateDashboard(accountType);

        // Save Authentication
        await context.storageState({
            path: user.storageState
        });

        console.log(`${accountType} account created successfully.`);

    });

}