const { expect } = require('@playwright/test');

class BasePage {

    constructor(page) {
        this.page = page;
    }

    // Navigate
    async navigate(url = '') {
        await this.page.goto(url);
    }

    // Click
    async click(locator) {

        if (!locator) {
            throw new Error('Locator is undefined. Check your Page Object.');
        }

        await expect(locator).toBeVisible({
            timeout: 30000
        });

        await locator.click();
    }

    // Fill
    async fill(locator, value) {

        if (!locator) {
            throw new Error('Locator is undefined. Check your Page Object.');
        }

        await expect(locator).toBeVisible({
            timeout: 10000
        });

        await locator.fill(value);
    }

    // Clear and Fill
    async clearAndFill(locator, value) {

        if (!locator) {
            throw new Error('Locator is undefined. Check your Page Object.');
        }

        await expect(locator).toBeVisible();

        await locator.clear();

        await locator.fill(value);
    }

    // Get Text
    async getText(locator) {

        await expect(locator).toBeVisible();

        return await locator.textContent();

    }

    // Visible
    async verifyVisible(locator) {

        if (!locator) {
            throw new Error('Locator is undefined. Check your Page Object.');
        }

        await expect(locator).toBeVisible({
            timeout: 10000
        });

    }

    // Hidden
    async verifyHidden(locator) {

        if (!locator) {
            throw new Error('Locator is undefined. Check your Page Object.');
        }

        await expect(locator).toBeHidden();

    }

    // Text
    async verifyText(locator, expectedText) {

        await expect(locator).toHaveText(expectedText);

    }

    // URL
    async verifyURL(expectedURL) {

        await expect(this.page).toHaveURL(expectedURL);

    }

    // Title
    async verifyTitle(expectedTitle) {

        await expect(this.page).toHaveTitle(expectedTitle);

    }

    // Scroll
    async scrollIntoView(locator) {

        await locator.scrollIntoViewIfNeeded();

    }

    // Hover
    async hover(locator) {

        await locator.hover();

    }

    // Press
    async press(locator, key) {

        await locator.press(key);

    }

    // Select
    async selectOption(locator, value) {

        await locator.selectOption(value);

    }

    // Checkbox
    async check(locator) {

        if (!(await locator.isChecked())) {

            await locator.check();

        }

    }

    async uncheck(locator) {

        if (await locator.isChecked()) {

            await locator.uncheck();

        }

    }

    // Upload
    async uploadFile(locator, filePath) {

        await locator.setInputFiles(filePath);

    }

    // Wait
    async waitForPageLoad() {

        await this.page.waitForLoadState('domcontentloaded');

        await this.page.waitForTimeout(2000);

    }

    async waitForNetworkIdle() {

        // Saleshandy has continuous background requests.
        // Wait for DOM instead of network idle.
        await this.page.waitForLoadState('domcontentloaded');

    }

    // Screenshot
    async takeScreenshot(name) {

        await this.page.screenshot({

            path: `screenshots/${name}.png`,

            fullPage: true

        });

    }

}

module.exports = BasePage;