// @ts-check
const { test, expect } = require('@playwright/test');
const { PaymentsPage } = require('../../pages/PaymentsPage');

test.describe('Payments UI', () => {

  test('shows the Payments page heading', async ({ page }) => {
    const paymentsPage = new PaymentsPage(page);
    await paymentsPage.goto();
    await expect(page.getByRole('heading', { name: /payments/i })).toBeVisible();
  });

  test('method dropdown contains all valid options', async ({ page }) => {
    const paymentsPage = new PaymentsPage(page);
    await paymentsPage.goto();

    const options = await paymentsPage.methodSelect.locator('option').allTextContents();
    expect(options).toContain('credit_card');
    expect(options).toContain('debit_card');
    expect(options).toContain('paypal');
    expect(options).toContain('bank_transfer');
    expect(options).toContain('crypto');
  });

  test('creates a payment and shows it in the table', async ({ page }) => {
    const paymentsPage = new PaymentsPage(page);
    await paymentsPage.goto();

    const countBefore = await paymentsPage.getPaymentCount();
    await paymentsPage.createPayment(1, 1, 75.00, 'paypal');
    const countAfter = await paymentsPage.getPaymentCount();

    expect(countAfter).toBeGreaterThan(countBefore);
    await expect(page.locator('table')).toContainText('paypal');
    await expect(page.locator('table')).toContainText('$75.00');
  });

  test('shows Complete and Fail buttons for PENDING payments', async ({ page }) => {
    const paymentsPage = new PaymentsPage(page);
    await paymentsPage.goto();

    // Create a new PENDING payment
    await paymentsPage.createPayment(1, 1, 25.00, 'paypal');

    await expect(page.locator('button', { hasText: 'Complete' }).first()).toBeVisible();
    await expect(page.locator('button', { hasText: 'Fail' }).first()).toBeVisible();
  });
});
