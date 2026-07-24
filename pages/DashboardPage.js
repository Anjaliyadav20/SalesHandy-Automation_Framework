const BasePage = require('./BasePage');
const { expect } = require('@playwright/test');

class DashboardPage extends BasePage {

    constructor(page) {
        super(page);

        // ===============================
        // Common Dashboard Locators
        // ===============================

        this.sequenceHeading = page.getByRole('heading', {
            name: /^Sequence$/i
        });

        this.settingsMenu = page.getByRole('link', {
            name: /Settings/i
        });

        // ===============================
        // Business Dashboard Locators
        // ===============================

        this.createSequenceButton = page.getByRole('button', {
            name: /Create Sequence/i
        });

        this.writeWithAIButton = page.getByRole('button', {
            name: /Write With AI/i
        });

        this.searchBox = page.getByPlaceholder('Search here...');

        // ===============================
        // Personal Dashboard Locators
        // (Add more after inspecting dashboard)
        // ===============================
        // Welcome Popup
        this.letsStartButton = page.getByRole('button', {
            name: "Let's Start"
        });

        this.exploreDemoButton = page.getByRole('button', {
            name: /Explore Demo Account/i
        });


        // ===============================
        // Client Dashboard Locators
        // (Add more after inspecting dashboard)
        // ===============================

    }

    // ===================================================
    // Common Entry Method
    // ===================================================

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

    // ===================================================
    // Business Dashboard
    // ===================================================

    async validateBusinessDashboard() {

        await this.page.waitForURL(/sequence/, {
            timeout: 30000
        });

        await expect(this.sequenceHeading).toBeVisible();
        await expect(this.createSequenceButton).toBeVisible();
        await expect(this.writeWithAIButton).toBeVisible();
        await expect(this.searchBox).toBeVisible();
        await expect(this.settingsMenu).toBeVisible();

        // Pause for 5 seconds to observe the UI
        await this.page.waitForTimeout(5000);

        console.log("✅ Business Dashboard Verified");
    }

    // ===================================================
    // Personal Dashboard
    // ===================================================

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

        // Wait for dashboard to become active
        await expect(this.sequenceHeading).toBeVisible();

        // Pause for 5 seconds to observe the UI
        await this.page.waitForTimeout(5000);

        console.log("✅ Personal Dashboard Loaded");

    }

    // ===================================================
    // Client Dashboard
    // ===================================================

    async validateClientDashboard() {

        await this.page.waitForURL(/sequence/, {
            timeout: 30000
        });

        await expect(this.sequenceHeading).toBeVisible();
        await expect(this.settingsMenu).toBeVisible();

        // Pause for 5 seconds to observe the UI
        await this.page.waitForTimeout(5000);

        console.log("✅ Client Dashboard Verified");
    }

}

module.exports = DashboardPage;