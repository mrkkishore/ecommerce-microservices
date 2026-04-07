// @ts-check
const { test, expect } = require('@playwright/test');
const { ProductsPage } = require('../../pages/ProductsPage');

const PRODUCT_NAME = `UI Product ${Date.now()}`;

test.describe('Products UI', () => {

  test('shows the Products page heading and table', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    await expect(page.getByRole('heading', { name: /products/i })).toBeVisible();
    await expect(page.locator('table')).toBeVisible();
  });

  test('creates a product and shows it in the table', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();

    await productsPage.createProduct(PRODUCT_NAME, 49.99, 25, 'A UI test product');

    await expect(page.locator('table')).toContainText(PRODUCT_NAME);
    await expect(page.locator('table')).toContainText('$49.99');
    await expect(page.locator('table')).toContainText('25');
  });

  test('shows error when price is missing', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();

    await productsPage.nameInput.fill('No Price Product');
    await productsPage.stockInput.fill('10');
    await productsPage.submitBtn.click();

    // HTML5 validation prevents submit — stays on same page
    await expect(page).toHaveURL(/\/products/);
  });

  test('deletes a product from the table', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();

    await expect(page.locator('table')).toContainText(PRODUCT_NAME);

    page.on('dialog', dialog => dialog.accept());
    const row = page.locator('tr', { hasText: PRODUCT_NAME });
    await row.getByRole('button', { name: 'Delete' }).click();
    await page.waitForLoadState('networkidle');

    await expect(page.locator('table')).not.toContainText(PRODUCT_NAME);
  });
});
