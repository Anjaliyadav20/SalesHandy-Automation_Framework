// helpers/AccountManager.js

const accounts = require('../data/accounts.json');

class AccountManager {

    /**
     * Get Account Details
     * @param {string} accountType
     * @returns {Object}
     */
    static getAccount(accountType) {

        const account = accounts[accountType.toLowerCase()];

        if (!account) {
            throw new Error(`Account type '${accountType}' not found.`);
        }

        return account;
    }

    /**
     * Get Email
     * @param {string} accountType
     * @returns {string}
     */
    static getEmail(accountType) {
        return this.getAccount(accountType).email;
    }

    /**
     * Get Password
     * @param {string} accountType
     * @returns {string}
     */
    static getPassword(accountType) {
        return this.getAccount(accountType).password;
    }

    /**
     * Get Phone Number
     * @param {string} accountType
     * @returns {string}
     */
    static getPhone(accountType) {
        return this.getAccount(accountType).phone;
    }

    /**
     * Get Storage State Path
     * @param {string} accountType
     * @returns {string}
     */
    static getStorageState(accountType) {
        return `auth/${accountType.toLowerCase()}.json`;
    }

    /**
     * Check if Account Exists
     * @param {string} accountType
     * @returns {boolean}
     */
    static accountExists(accountType) {
        return !!accounts[accountType.toLowerCase()];
    }

    /**
     * Get All Accounts
     * @returns {Object}
     */
    static getAllAccounts() {
        return accounts;
    }

    /**
     * Get All Account Types
     * @returns {Array}
     */
    static getAccountTypes() {
        return Object.keys(accounts);
    }

}

module.exports = AccountManager;