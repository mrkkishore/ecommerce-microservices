// @ts-check
const { test, expect } = require('@playwright/test');
const { UsersPage } = require('../../pages/UsersPage');

const TEST_USERNAME = 'ui_test_user';
const TEST_EMAIL    = `ui_${Date.now()}@test.com`;
const TEST_PASSWORD = 'uipass123';

test.describe('Users UI', () => {

  test('shows the Users page heading and table', async ({ page }) => {
    const usersPage = new UsersPage(page);
    await usersPage.goto();
    await expect(page.getByRole('heading', { name: /users/i })).toBeVisible();
    await expect(page.locator('table')).toBeVisible();
  });

  test('creates a user and shows it in the table', async ({ page }) => {
    const usersPage = new UsersPage(page);
    await usersPage.goto();

    await usersPage.createUser(TEST_USERNAME, TEST_EMAIL, TEST_PASSWORD);

    await expect(page.locator('table')).toContainText(TEST_USERNAME);
    await expect(page.locator('table')).toContainText(TEST_EMAIL);
  });

  test('shows error for duplicate email', async ({ page }) => {
    const usersPage = new UsersPage(page);
    await usersPage.goto();

    // Try creating with same email again
    await usersPage.createUser('another_user', TEST_EMAIL, 'pass123');

    await expect(page.locator('text=Email already in use')).toBeVisible();
  });

  test('shows error when required fields are missing', async ({ page }) => {
    const usersPage = new UsersPage(page);
    await usersPage.goto();

    // Try to submit without filling anything — HTML5 validation kicks in
    await usersPage.submitBtn.click();
    // Form should NOT submit (browser native validation)
    await expect(page).toHaveURL(/\/users/);
  });

  test('deletes a user from the table', async ({ page }) => {
    const usersPage = new UsersPage(page);
    await usersPage.goto();

    // Confirm the user is present
    await expect(page.locator('table')).toContainText(TEST_EMAIL);

    // Set up dialog handler before clicking delete
    page.on('dialog', dialog => dialog.accept());
    const row = page.locator('tr', { hasText: TEST_EMAIL });
    await row.getByRole('button', { name: 'Delete' }).click();
    await page.waitForLoadState('networkidle');

    await expect(page.locator('table')).not.toContainText(TEST_EMAIL);
  });
});
