// pages/OnboardingPage.js

const BasePage = require('./BasePage');
const onboardingData = require('../data/onboarding.json');

class OnboardingPage extends BasePage {

    constructor(page) {
        super(page);

        // ===========================
        // Account Type
        // ===========================

        this.accountOptions = page.locator('.radio-container label');

        this.clientOption = this.accountOptions.nth(0);
        this.businessOption = this.accountOptions.nth(1);
        this.personalOption = this.accountOptions.nth(2);

        // ===========================
        // Buttons
        // ===========================

        // Arrow button used after every question
        this.nextArrow = page.locator('button').filter({
            has: page.locator('img')
        }).last();

        // Finish button (if any)
        this.finishButton = page.getByRole('button', {
            name: /finish|done|get started/i
        });

        // Welcome popup
        this.letsStartButton = page.getByRole('button', {
            name: /let'?s start/i
        });

    }

    // ==========================================
    // Select Account Type
    // ==========================================

    async selectAccountType(type) {

        switch (type.toLowerCase()) {

            case "business":
                await this.click(this.businessOption);
                break;

            case "client":
                await this.click(this.clientOption);
                break;

            case "personal":
                await this.click(this.personalOption);
                break;

            default:
                throw new Error(`Invalid account type : ${type}`);
        }

        await this.page.waitForTimeout(700);

        if (await this.nextArrow.isVisible().catch(() => false)) {
            await this.click(this.nextArrow);
        }

    }

    // ==========================================
    // Select Answer
    // ==========================================

    async selectAnswer(answer) {

        const option = this.page.getByRole("button", {
            name: new RegExp(`^${answer}$`, "i")
        });

        await this.click(option);

    }

    // ==========================================
    // Next Arrow
    // ==========================================

    async clickNextArrow() {

        if (await this.nextArrow.isVisible().catch(() => false)) {
            await this.click(this.nextArrow);
            await this.page.waitForTimeout(500);
        }

    }

    // ==========================================
    // Let's Start
    // ==========================================

    async clickLetsStart() {

        if (await this.letsStartButton.isVisible().catch(() => false)) {

            await this.click(this.letsStartButton);

        }

    }

    // ==========================================
    // Complete Onboarding
    // ==========================================

    async completeOnboarding(accountType) {

        await this.selectAccountType(accountType);

        const questions = onboardingData[accountType.toLowerCase()];

        for (const question of questions) {

            await this.verifyVisible(
                this.page.getByText(question.question, {
                    exact: false
                })
            );

            await this.selectAnswer(question.answer);

            await this.clickNextArrow();

        }

        if (await this.finishButton.isVisible().catch(() => false)) {
            await this.click(this.finishButton);
        }

        if (await this.letsStartButton.isVisible().catch(() => false)) {
            await this.clickLetsStart();
        }

    }

}

module.exports = OnboardingPage;