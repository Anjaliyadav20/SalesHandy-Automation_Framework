const GmailHelper = require("./GmailHelper");

class OTPHelper {

    static async getOTP(timeout = 30000) {

        const gmail = new GmailHelper();
        const startTime = Date.now();

        while (Date.now() - startTime < timeout) {

            try {

                const email = await gmail.getLatestOTPEmail();

                const body = Buffer.from(
                    email.payload.parts?.find(p => p.mimeType === "text/html")?.body?.data ||
                    email.payload.parts?.find(p => p.mimeType === "text/plain")?.body?.data ||
                    email.payload.body?.data ||
                    "",
                    "base64"
                ).toString("utf8");

                console.log("===== EMAIL BODY =====");
                console.log(body);

                // Remove HTML tags
                // Remove HTML tags
                const plainText = body.replace(/<[^>]+>/g, " ");

                // Convert multiple spaces/newlines into a single space
                const cleanedText = plainText.replace(/\s+/g, " ").trim();

                console.log("===== CLEANED EMAIL =====");
                console.log(cleanedText);

                // Find the first standalone 4-digit number
                const match = cleanedText.match(/\b\d{4}\b/);

                if (match) {
                    console.log("OTP Found:", match[0]);
                    return match[0];
                }

                console.log("OTP not found.");

            } catch (err) {
                // Ignore and retry
            }

            // Wait 3 seconds before checking Gmail again
            await new Promise(resolve => setTimeout(resolve, 3000));
        }

        throw new Error("OTP email was not received within 30 seconds.");
    }
}

module.exports = OTPHelper;