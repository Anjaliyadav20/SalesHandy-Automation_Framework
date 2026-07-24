const fs = require("fs");
const path = require("path");
const { google } = require("googleapis");

class GmailHelper {
    constructor() {
        const credentials = require(path.join(process.cwd(), "credentials.json"));
        const token = require(path.join(process.cwd(), "token.json"));

        const { client_secret, client_id, redirect_uris } =
            credentials.installed || credentials.web;

        const auth = new google.auth.OAuth2(
            client_id,
            client_secret,
            redirect_uris[0]
        );

        auth.setCredentials(token);

        this.gmail = google.gmail({
            version: "v1",
            auth
        });
    }

    async getLatestOTPEmail() {

        const response = await this.gmail.users.messages.list({
            userId: "me",
            q: 'from:hello@getsaleshandy.com subject:"One time password" newer_than:10m',
            maxResults: 5
        });

        if (!response.data.messages?.length) {
            throw new Error("Saleshandy OTP email not found.");
        }

        for (const msg of response.data.messages) {

            const message = await this.gmail.users.messages.get({
                userId: "me",
                id: msg.id,
                format: "full"
            });

            console.log("Email Snippet:");
            console.log(message.data.snippet);

            return message.data;
        }

        throw new Error("OTP email not found.");
    }
}

module.exports = GmailHelper;