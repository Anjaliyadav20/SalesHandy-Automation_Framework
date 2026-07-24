const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class LoginPage extends BasePage {

    constructor(page) {

        super(page);

        // Login Form
        this.emailTextbox = this.page.locator('input[name="email"]');

        this.passwordTextbox = this.page.locator('input[name="password"]');

        // Buttons
        this.loginButton = this.page.getByRole('button', { name: 'Login' });

        this.signUpLink = page.getByRole('link', {
            name: /sign up!/i
        });

        // OTP (after signup)
        this.otpTextbox = page.locator('input[type="text"]').first();

        this.verifyButton = page.getByRole('button', {
            name: /verify/i
        });

    }

    // Open Login Page
    async open() {

        await this.navigate('/');

        await this.waitForPageLoad();

        await this.verifyVisible(this.emailTextbox);

    }

    // Verify Login Page
    async verifyLoginPage() {

        await this.verifyVisible(this.emailTextbox);

        await this.verifyVisible(this.passwordTextbox);

        await this.verifyVisible(this.loginButton);

        await this.verifyVisible(this.signUpLink);

    }

    // Click Signup Link
    async clickSignUp() {

        await this.click(this.signUpLink);

    }

    // Login
    async login(email, password) {

        await this.fill(this.emailTextbox, email);

        await this.fill(this.passwordTextbox, password);

        await expect(this.loginButton).toBeEnabled({
            timeout: 10000
        });

        await this.click(this.loginButton);

    }

    // OTP
    async enterOTP(otp) {

        await this.fill(this.otpTextbox, otp);

        await this.click(this.verifyButton);

    }

}

module.exports = LoginPage;