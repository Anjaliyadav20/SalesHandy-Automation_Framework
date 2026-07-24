const fs = require("fs");
const path = require("path");
const { authenticate } = require("@google-cloud/local-auth");
const { google } = require("googleapis");

const SCOPES = ["https://www.googleapis.com/auth/gmail.readonly"];

async function authorize() {
    const auth = await authenticate({
        scopes: SCOPES,
        keyfilePath: path.join(__dirname, "credentials.json"),
    });

    const token = auth.credentials;

    fs.writeFileSync(
        path.join(__dirname, "token.json"),
        JSON.stringify(token, null, 2)
    );

    console.log("✅ token.json created successfully!");
}

authorize().catch(console.error);