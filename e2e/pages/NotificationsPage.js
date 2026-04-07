/**
 * Page Object Model for the Notifications page (/notifications).
 */
class NotificationsPage {
  constructor(page) {
    this.page = page;

    this.userIdInput  = page.getByPlaceholder('User ID');
    this.messageInput = page.getByPlaceholder('Message');
    this.typeSelect   = page.locator('select');
    this.submitBtn    = page.getByRole('button', { name: 'Send' });
    this.table        = page.locator('table');
  }

  async goto() {
    await this.page.goto('/notifications');
    await this.page.waitForLoadState('networkidle');
  }

  async sendNotification(userId, message, type = 'EMAIL') {
    await this.userIdInput.fill(String(userId));
    await this.messageInput.fill(message);
    await this.typeSelect.selectOption(type);
    await this.submitBtn.click();
    await this.page.waitForLoadState('networkidle');
  }

  async deleteNotification(rowIndex) {
    const rows = await this.page.locator('tbody tr').all();
    this.page.once('dialog', dialog => dialog.accept());
    await rows[rowIndex].getByRole('button', { name: 'Delete' }).click();
    await this.page.waitForLoadState('networkidle');
  }

  async getNotificationCount() {
    return this.page.locator('tbody tr').count();
  }

  async isMessageVisible(message) {
    return this.table.locator(`text=${message}`).isVisible();
  }
}

module.exports = { NotificationsPage };
