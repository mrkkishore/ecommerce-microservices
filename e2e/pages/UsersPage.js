/**
 * Page Object Model for the Users page (/users).
 * Encapsulates all selectors and actions for user management UI.
 */
class UsersPage {
  constructor(page) {
    this.page = page;

    // Form inputs
    this.usernameInput = page.getByPlaceholder('Username');
    this.emailInput    = page.getByPlaceholder('Email');
    this.passwordInput = page.getByPlaceholder('Password');
    this.submitBtn     = page.getByRole('button', { name: 'Create' });

    // Table
    this.table = page.locator('table');
  }

  async goto() {
    await this.page.goto('/users');
    await this.page.waitForLoadState('networkidle');
  }

  async createUser(username, email, password) {
    await this.usernameInput.fill(username);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitBtn.click();
    await this.page.waitForLoadState('networkidle');
  }

  async deleteUser(email) {
    const row = this.page.locator('tr', { hasText: email });
    await row.getByRole('button', { name: 'Delete' }).click();
    this.page.once('dialog', dialog => dialog.accept());
    await this.page.waitForLoadState('networkidle');
  }

  async getUserRows() {
    return this.page.locator('tbody tr').all();
  }

  async isUserVisible(username) {
    return this.table.locator(`text=${username}`).isVisible();
  }
}

module.exports = { UsersPage };
