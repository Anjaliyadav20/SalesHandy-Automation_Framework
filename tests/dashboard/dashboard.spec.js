const { test } = require('@playwright/test');

const DashboardPage = require('../../pages/DashboardPage');

const AccountManager = require('../../helpers/AccountManager');

const accountTypes = ['business', 'personal', 'client'];

for (const accountType of accountTypes) {

    const account = AccountManager.getAccount(accountType);

    test.describe(`${accountType} Dashboard`, () => {

        test.use({
            storageState: account.storageState
        });

        test(`Validate ${accountType} Dashboard`, async ({ page }) => {

            const dashboardPage = new DashboardPage(page);

            await page.goto('/');

            await dashboardPage.validateDashboard();

        });

    });

}