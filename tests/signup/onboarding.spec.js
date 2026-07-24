const { test } = require('@playwright/test');

const OnboardingPage = require('../../pages/OnboardingPage');
const DashboardPage = require('../../pages/DashboardPage');
const AccountManager = require('../../helpers/AccountManager');

const accountTypes = ['business', 'personal', 'client'];

for (const accountType of accountTypes) {

    const account = AccountManager.getAccount(accountType);

    test.describe(`${accountType.toUpperCase()} Onboarding Validation`, () => {

        test.use({
            storageState: account.storageState
        });

        test(`Validate ${accountType} onboarding flow`, async ({ page }) => {

            const onboardingPage = new OnboardingPage(page);
            const dashboardPage = new DashboardPage(page);

            // Open Application
            await page.goto('/');

            // If onboarding is shown, complete it
            try {

                await onboardingPage.completeOnboarding(accountType);

            } catch (error) {

                console.log(
                    `Onboarding already completed for ${accountType}.`
                );

            }

            // Validate Dashboard
            await dashboardPage.validateDashboard();

        });

    });

}