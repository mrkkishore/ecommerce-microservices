// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Dashboard UI', () => {

  test('loads the dashboard and shows all service cards', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
    await expect(page.locator('text=Users')).toBeVisible();
    await expect(page.locator('text=Products')).toBeVisible();
    await expect(page.locator('text=Orders')).toBeVisible();
    await expect(page.locator('text=Payments')).toBeVisible();
    await expect(page.locator('text=Notifications')).toBeVisible();
  });

  test('navbar links navigate to correct pages', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: /users/i }).click();
    await expect(page).toHaveURL(/\/users/);

    await page.getByRole('link', { name: /products/i }).click();
    await expect(page).toHaveURL(/\/products/);

    await page.getByRole('link', { name: /orders/i }).click();
    await expect(page).toHaveURL(/\/orders/);

    await page.getByRole('link', { name: /payments/i }).click();
    await expect(page).toHaveURL(/\/payments/);

    await page.getByRole('link', { name: /notifications/i }).click();
    await expect(page).toHaveURL(/\/notifications/);
  });
});
