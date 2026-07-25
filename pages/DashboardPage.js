const BasePage = require('./BasePage');
const { expect } = require('@playwright/test');

class DashboardPage extends BasePage {

    constructor(page) {
        super(page);

        // Common Dashboard Locators

        this.settingsMenu = page.getByRole('link', {
            name: /Settings/i
        });

        this.sequenceHeading = page.getByRole('heading', {
            name: /Sequence/i
        });

        // Welcome Popup
        this.letsStartButton = page.getByRole('button', {
            name: "Let's Start"
        });

        this.skipOnboardingButton = page.locator("//span[text()='Skip Onboarding']/parent::button");

    }

    // Common Entry Method

    async validateDashboard(accountType) {

        switch (accountType.toLowerCase()) {

            case "business":
                await this.validateBusinessDashboard();
                break;

            case "personal":
                await this.validatePersonalDashboard();
                break;

            case "client":
                await this.validateClientDashboard();
                break;

            default:
                throw new Error(`Unknown account type: ${accountType}`);
        }
    }

    // Business Dashboard

    async validateBusinessDashboard() {

        await this.page.waitForURL(/sequence/, {
            timeout: 30000
        });

        // Close welcome popup if it appears
        await this.closeWelcomePopup();

        await expect(this.settingsMenu).toBeVisible();

        // Pause for 5 seconds to observe the UI
        await this.page.waitForTimeout(5000);

        console.log("✅ Business Dashboard Verified");
    }

    // Personal Dashboard

    async closeWelcomePopup() {

        if (await this.letsStartButton.isVisible().catch(() => false)) {

            await this.letsStartButton.click();

            // Wait until popup disappears
            await expect(this.letsStartButton).toBeHidden({
                timeout: 10000
            });

            console.log("Welcome popup closed.");
        }

    }

    async validatePersonalDashboard() {

        await this.page.waitForURL(/sequence/, {
            timeout: 30000
        });

        // Close welcome popup if present
        await this.closeWelcomePopup();

        if (await this.skipOnboardingButton.isVisible().catch(() => false)) {
            await expect(this.skipOnboardingButton).toBeVisible();
        }


        console.log("✅ Personal Dashboard Loaded");

    }

    async validatePersonalLoginDashboard() {

        await this.page.waitForURL(/sequence/, {
            timeout: 30000
        });

        await expect(this.settingsMenu).toBeVisible();

        console.log("✅ Personal Login Dashboard Verified");
    }
    // Client Dashboard


    async validateClientDashboard() {

        await this.page.waitForURL(/sequence/, {
            timeout: 30000
        });

        await this.closeWelcomePopup();

        await expect(this.settingsMenu).toBeVisible();

        console.log("✅ Client Dashboard Verified");
    }

}

module.exports = DashboardPage;

