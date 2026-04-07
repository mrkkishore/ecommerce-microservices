/**
 * Page Object Model for the Orders page (/orders).
 */
class OrdersPage {
  constructor(page) {
    this.page = page;

    this.userIdInput    = page.getByPlaceholder('User ID');
    this.productIdInput = page.getByPlaceholder('Product ID');
    this.quantityInput  = page.getByPlaceholder('Quantity');
    this.submitBtn      = page.getByRole('button', { name: 'Place Order' });
    this.table          = page.locator('table');
  }

  async goto() {
    await this.page.goto('/orders');
    await this.page.waitForLoadState('networkidle');
  }

  async placeOrder(userId, productId, quantity) {
    await this.userIdInput.fill(String(userId));
    await this.productIdInput.fill(String(productId));
    await this.quantityInput.fill(String(quantity));
    await this.submitBtn.click();
    await this.page.waitForLoadState('networkidle');
  }

  async changeOrderStatus(rowIndex, status) {
    const rows = await this.page.locator('tbody tr').all();
    const select = rows[rowIndex].locator('select');
    await select.selectOption(status);
    await this.page.waitForLoadState('networkidle');
  }

  async deleteOrder(rowIndex) {
    const rows = await this.page.locator('tbody tr').all();
    this.page.once('dialog', dialog => dialog.accept());
    await rows[rowIndex].getByRole('button', { name: 'Delete' }).click();
    await this.page.waitForLoadState('networkidle');
  }

  async getOrderCount() {
    return this.page.locator('tbody tr').count();
  }
}

module.exports = { OrdersPage };
