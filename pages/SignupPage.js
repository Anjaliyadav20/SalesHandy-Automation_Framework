const BasePage = require('./BasePage');

class SignupPage extends BasePage {

    constructor(page) {
        super(page);

        this.signupHeading = page.getByRole('heading', {
            name: 'Create your account'
        });

        this.firstNameTextbox = page.locator('input[name="firstName"]');

        this.lastNameTextbox = page.locator('input[name="lastName"]');

        this.emailTextbox = page.locator('input[name="email"]');

        this.phoneTextbox = page.locator('input[name="phone"]');

        this.passwordTextbox = page.locator('input[name="password"]');

        this.signUpButton = page.getByRole('button', {
            name: /^Sign up$/i
        });
    }

    async verifySignupPage() {

        await this.verifyVisible(this.signupHeading);
        await this.verifyVisible(this.firstNameTextbox);
        await this.verifyVisible(this.lastNameTextbox);
        await this.verifyVisible(this.emailTextbox);
        await this.verifyVisible(this.passwordTextbox);

    }

    async enterFirstName(firstName) {
        await this.fill(this.firstNameTextbox, firstName);
    }

    async enterLastName(lastName) {
        await this.fill(this.lastNameTextbox, lastName);
    }

    async enterEmail(email) {
        await this.fill(this.emailTextbox, email);
    }

    async enterPhone(phone) {
        if (phone) {
            await this.fill(this.phoneTextbox, phone);
        }
    }

    async enterPassword(password) {
        await this.fill(this.passwordTextbox, password);
    }

    async clickSignUp() {
        await this.click(this.signUpButton);
    }

    async signup(user) {

        await this.enterFirstName(user.firstName);
        await this.enterLastName(user.lastName);
        await this.enterEmail(user.email);
        await this.enterPhone(user.phone);
        await this.enterPassword(user.password);

        await this.clickSignUp();

        // Wait for onboarding popup
        await this.page.getByRole('heading', {
            name: /let.?s shape your experience/i
        }).waitFor({
            state: 'visible',
            timeout: 30000
        });
    }

}

module.exports = SignupPage;