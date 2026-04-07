/**
 * Page Object Model for the Products page (/products).
 */
class ProductsPage {
  constructor(page) {
    this.page = page;

    this.nameInput        = page.getByPlaceholder('Name');
    this.descriptionInput = page.getByPlaceholder('Description');
    this.priceInput       = page.getByPlaceholder('Price');
    this.stockInput       = page.getByPlaceholder('Stock');
    this.submitBtn        = page.getByRole('button', { name: 'Add' });
    this.table            = page.locator('table');
  }

  async goto() {
    await this.page.goto('/products');
    await this.page.waitForLoadState('networkidle');
  }

  async createProduct(name, price, stock, description = '') {
    await this.nameInput.fill(name);
    if (description) await this.descriptionInput.fill(description);
    await this.priceInput.fill(String(price));
    await this.stockInput.fill(String(stock));
    await this.submitBtn.click();
    await this.page.waitForLoadState('networkidle');
  }

  async deleteProduct(name) {
    const row = this.page.locator('tr', { hasText: name });
    this.page.once('dialog', dialog => dialog.accept());
    await row.getByRole('button', { name: 'Delete' }).click();
    await this.page.waitForLoadState('networkidle');
  }

  async isProductVisible(name) {
    return this.table.locator(`text=${name}`).isVisible();
  }
}

module.exports = { ProductsPage };
