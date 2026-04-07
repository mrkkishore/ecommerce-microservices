/**
 * Page Object Model for the Payments page (/payments).
 */
class PaymentsPage {
  constructor(page) {
    this.page = page;

    this.orderIdInput = page.getByPlaceholder('Order ID');
    this.userIdInput  = page.getByPlaceholder('User ID');
    this.amountInput  = page.getByPlaceholder('Amount');
    this.methodSelect = page.locator('select').first();
    this.submitBtn    = page.getByRole('button', { name: 'Create' });
    this.table        = page.locator('table');
  }

  async goto() {
    await this.page.goto('/payments');
    await this.page.waitForLoadState('networkidle');
  }

  async createPayment(orderId, userId, amount, method = 'paypal') {
    await this.orderIdInput.fill(String(orderId));
    await this.userIdInput.fill(String(userId));
    await this.amountInput.fill(String(amount));
    await this.methodSelect.selectOption(method);
    await this.submitBtn.click();
    await this.page.waitForLoadState('networkidle');
  }

  async completePayment(rowIndex) {
    const rows = await this.page.locator('tbody tr').all();
    await rows[rowIndex].getByRole('button', { name: 'Complete' }).click();
    await this.page.waitForLoadState('networkidle');
  }

  async failPayment(rowIndex) {
    const rows = await this.page.locator('tbody tr').all();
    await rows[rowIndex].getByRole('button', { name: 'Fail' }).click();
    await this.page.waitForLoadState('networkidle');
  }

  async getPaymentCount() {
    return this.page.locator('tbody tr').count();
  }
}

module.exports = { PaymentsPage };
