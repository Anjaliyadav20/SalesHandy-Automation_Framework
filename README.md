# Saleshandy Automation Framework

## Project Overview

This project is an end-to-end UI automation framework developed using **Playwright with JavaScript** for automating the Saleshandy application.

The framework follows the **Page Object Model (POM)** design pattern and is built to support reusable, maintainable, and scalable test automation.

The framework currently automates:

- User Signup
- User Login
- OTP Verification using Gmail API
- Onboarding Flow
- Dashboard Validation
- Multiple Account Types

---

# Tech Stack

- Playwright
- JavaScript (Node.js)
- Gmail API
- Google OAuth 2.0
- Playwright HTML Report

---

# Project Structure

```
Saleshandy-Automation
│
├── pages/
│   ├── BasePage.js
│   ├── LoginPage.js
│   ├── SignupPage.js
│   ├── OTPPage.js
│   ├── OnboardingPage.js
│   └── DashboardPage.js
│
├── helpers/
│   ├── AccountManager.js
│   ├── GmailHelper.js
│   ├── OTPHelper.js
│
├── data/
│   ├── accounts.json
│   └── onboarding.json
│
├── tests/
│   ├── signup/
│   ├── login/
│   └── dashboard/
│
├── playwright.config.js
├── package.json
├── .env
└── README.md
```

---

# Framework Design

The framework follows the **Page Object Model (POM)** architecture.

- Each application page is maintained separately.
- Test data is externalized into JSON files.
- OTP retrieval is automated using Gmail API.
- Reusable helper classes reduce duplicate code.
- Different account types are supported through parameterization.

---

# Features

- End-to-End Signup Automation
- End-to-End Login Automation
- Gmail OTP Automation
- Dashboard Validation
- Reusable Page Objects
- Parameterized Test Execution
- External Test Data
- HTML Reporting
- Screenshot Capture on Failure
- Video Recording on Failure
- Trace Collection on Failure

---

# Supported Account Types

- Business
- Personal
- Client

Each account type executes:

- Signup
- Onboarding
- Login
- Dashboard Validation

using a common reusable framework.

---

# Prerequisites

Install the following before running the project:

- Node.js (v18 or above)
- Visual Studio Code
- Playwright
- Google Cloud Project
- Gmail API enabled
- OAuth Credentials

---

# Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into project

```bash
cd Saleshandy-Automation
```

Install dependencies

```bash
npm install
```

Install Playwright browsers

```bash
npx playwright install
```

---

# Environment Configuration

Create a `.env` file.

Example:

```env
BASE_URL=https://my.saleshandy.com

HEADLESS=false

TIMEOUT=30000
```

---

# Gmail API Setup

1. Enable Gmail API from Google Cloud Console.

2. Create OAuth Credentials.

3. Download `credentials.json`.

4. Generate `token.json`.

```bash
node generateToken.js
```

---

# Test Data

Account details are stored in

```
data/accounts.json
```

Onboarding answers are stored in

```
data/onboarding.json
```

This allows the framework to support multiple account types without modifying the test scripts.

---

# Running Tests

## Run All Tests

```bash
npx playwright test
```

---

## Run Signup Tests

```bash
npx playwright test tests/signup/signup.spec.js
```

---

## Run Login Tests

```bash
npx playwright test tests/login/login.spec.js
```

---

## Run Tests in Headed Mode

```bash
npx playwright test --headed
```

---

## Run Specific Browser

```bash
npx playwright test --project=chromium
```

---

## Run Only Personal Tests

```javascript
const accountTypes = ["personal"];
```

Then execute

```bash
npx playwright test tests/signup/signup.spec.js --headed
```

---

## Run Only Business Tests

```javascript
const accountTypes = ["business"];
```

---

## Run Only Client Tests

```javascript
const accountTypes = ["client"];
```

---

# Reports

After execution

Open HTML report

```bash
npx playwright show-report
```

---

# Framework Workflow

```
Signup
      │
      ▼
Onboarding
      │
      ▼
Dashboard
      │
      ▼
Logout
      │
      ▼
Login
      │
      ▼
Email + Password
      │
      ▼
OTP Verification
      │
      ▼
Dashboard Validation
```

---

# Design Principles

- Page Object Model (POM)
- Reusable Components
- Data Driven Testing
- Parameterized Execution
- Separation of Test Data
- Easy Maintenance
- Scalable Framework

---

# Error Handling

The framework automatically captures:

- Screenshots on failure
- Playwright Trace
- Video Recording
- HTML Reports

This helps in debugging failed test executions.

---

# Future Enhancements

- GitHub Actions CI/CD Integration
- Cross Browser Execution
- Parallel Execution
- Allure Reporting
- API Automation
- Database Validation
- Docker Support
- Jenkins Pipeline Integration

---

# Author

Developed as part of the Saleshandy QA Automation Assignment using Playwright and JavaScript.

## Important Notes

- The Login flow is configured to work with a Gmail account integrated with the Gmail API for OTP retrieval.
- To execute the Login automation successfully, use the configured email account associated with the generated `token.json`.
- Personal account automation should use the configured Gmail account because OTP verification is automated using the Gmail API.
- Changing the email account without updating the Gmail API credentials (`credentials.json` and `token.json`) will cause the OTP verification to fail.
