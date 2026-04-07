// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,   // Run tests sequentially — services share the same DB
  retries: 1,
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: 'http://localhost:3000',     // Frontend
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'api',
      testMatch: '**/tests/api/**/*.spec.js',
      use: {
        // API tests use the gateway directly — no browser needed
        baseURL: 'http://localhost:8080',
      },
    },
    {
      name: 'ui-chromium',
      testMatch: '**/tests/ui/**/*.spec.js',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
