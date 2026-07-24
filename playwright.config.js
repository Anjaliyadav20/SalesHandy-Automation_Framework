// playwright.config.js

require('dotenv').config();

const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './tests',

  timeout: 60000,

  expect: {
    timeout: 10000,
  },

  fullyParallel: false,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 1,

  workers: 1,

  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],

  use: {
    baseURL: process.env.BASE_URL,

    headless: process.env.HEADLESS === 'true',

    // Open browser in maximized mode
    viewport: null,

    launchOptions: {
      args: ['--start-maximized']
    },

    ignoreHTTPSErrors: true,

    actionTimeout: 15000,

    navigationTimeout: 30000,

    screenshot: 'only-on-failure',

    trace: 'retain-on-failure',

    video: 'retain-on-failure'
  },

  projects: [

    {
      name: 'chromium',

      use: {
        ...devices['Desktop Chrome']
      }

    }

  ]

});