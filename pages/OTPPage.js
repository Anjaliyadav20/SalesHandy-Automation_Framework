const BasePage = require('./BasePage');
const { expect } = require('@playwright/test');

class OTPPage extends BasePage {

    constructor(page) {

        super(page);

        // Heading
        this.heading = page.getByRole('heading', {
            name: /Verification Code/i
        });

        // All OTP input boxes
        this.otpInputs = page.locator('input[type="number"]');

        // Verify button
        this.verifyButton = page.getByRole('button', {
            name: /^Verify$/i
        });

    }

    async verifyOTPPage() {

        // Wait for OTP page
        await expect(this.heading).toBeVisible({
            timeout: 15000
        });

        // Wait until all four OTP inputs are rendered
        await expect(this.otpInputs).toHaveCount(4, {
            timeout: 15000
        });

        console.log("OTP Inputs Found :", await this.otpInputs.count());

    }

    async verifyOTP(otp) {

        await this.verifyOTPPage();

        console.log("OTP Received :", otp);

        for (let i = 0; i < 4; i++) {

            await this.otpInputs.nth(i).fill(otp[i]);

        }

        // Sometimes Saleshandy auto-submits,
        // sometimes Verify button appears.

        if (await this.verifyButton.isVisible().catch(() => false)) {
            await this.verifyButton.click();
        }

        await this.page.waitForURL(/sequence/, {
            timeout: 20000
        });

        console.log("OTP verification successful.");

    }

}

module.exports = OTPPage;