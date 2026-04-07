// @ts-check
const { test, expect } = require('@playwright/test');
const { NotificationsPage } = require('../../pages/NotificationsPage');

test.describe('Notifications UI', () => {

  test('shows the Notifications page heading', async ({ page }) => {
    const notifPage = new NotificationsPage(page);
    await notifPage.goto();
    await expect(page.getByRole('heading', { name: /notifications/i })).toBeVisible();
  });

  test('sends an EMAIL notification and shows it in the table', async ({ page }) => {
    const notifPage = new NotificationsPage(page);
    await notifPage.goto();

    const msg = `UI Email Test ${Date.now()}`;
    await notifPage.sendNotification(1, msg, 'EMAIL');

    await expect(page.locator('table')).toContainText(msg);
    await expect(page.locator('table')).toContainText('EMAIL');
  });

  test('sends a PUSH notification', async ({ page }) => {
    const notifPage = new NotificationsPage(page);
    await notifPage.goto();

    const msg = `UI Push Test ${Date.now()}`;
    await notifPage.sendNotification(1, msg, 'PUSH');

    await expect(page.locator('table')).toContainText(msg);
    await expect(page.locator('table')).toContainText('PUSH');
  });

  test('sends an IN_APP notification', async ({ page }) => {
    const notifPage = new NotificationsPage(page);
    await notifPage.goto();

    const msg = `UI In-App Test ${Date.now()}`;
    await notifPage.sendNotification(1, msg, 'IN_APP');

    await expect(page.locator('table')).toContainText(msg);
    await expect(page.locator('table')).toContainText('IN_APP');
  });

  test('type dropdown contains all four options', async ({ page }) => {
    const notifPage = new NotificationsPage(page);
    await notifPage.goto();

    const options = await notifPage.typeSelect.locator('option').allTextContents();
    expect(options).toContain('EMAIL');
    expect(options).toContain('SMS');
    expect(options).toContain('PUSH');
    expect(options).toContain('IN_APP');
  });

  test('deletes a notification', async ({ page }) => {
    const notifPage = new NotificationsPage(page);
    await notifPage.goto();

    const countBefore = await notifPage.getNotificationCount();
    if (countBefore === 0) {
      await notifPage.sendNotification(1, 'To be deleted', 'SMS');
    }

    page.on('dialog', dialog => dialog.accept());
    const rows = await page.locator('tbody tr').all();
    await rows[0].getByRole('button', { name: 'Delete' }).click();
    await page.waitForLoadState('networkidle');

    const countAfter = await notifPage.getNotificationCount();
    expect(countAfter).toBeLessThan(countBefore || 1);
  });
});
