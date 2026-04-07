# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\notifications.ui.spec.js >> Notifications UI >> shows the Notifications page heading
- Location: tests\ui\notifications.ui.spec.js:7:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /notifications/i })
Expected: visible
Error: strict mode violation: getByRole('heading', { name: /notifications/i }) resolved to 2 elements:
    1) <h1>Notifications</h1> aka getByRole('heading', { name: 'Notifications', exact: true })
    2) <h2>All Notifications</h2> aka getByRole('heading', { name: 'All Notifications' })

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByRole('heading', { name: /notifications/i })

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - generic [ref=e4]: 🛒 ECommerce
    - generic [ref=e5]:
      - link "Dashboard" [ref=e6] [cursor=pointer]:
        - /url: /
      - link "Users" [ref=e7] [cursor=pointer]:
        - /url: /users
      - link "Products" [ref=e8] [cursor=pointer]:
        - /url: /products
      - link "Orders" [ref=e9] [cursor=pointer]:
        - /url: /orders
      - link "Payments" [ref=e10] [cursor=pointer]:
        - /url: /payments
      - link "Notifications" [ref=e11] [cursor=pointer]:
        - /url: /notifications
  - main [ref=e12]:
    - generic [ref=e13]:
      - heading "Notifications" [level=1] [ref=e14]
      - generic [ref=e15]:
        - heading "Send Notification" [level=2] [ref=e16]
        - generic [ref=e17]:
          - spinbutton [ref=e18]
          - textbox "Subject (optional)" [ref=e19]
          - textbox "Message" [ref=e20]
          - combobox [ref=e21]:
            - option "EMAIL" [selected]
            - option "SMS"
            - option "PUSH"
            - option "IN_APP"
          - button "Send" [ref=e22] [cursor=pointer]
      - heading "All Notifications" [level=2] [ref=e23]
      - table [ref=e25]:
        - rowgroup [ref=e26]:
          - row "ID User Subject Message Type Status Created" [ref=e27]:
            - columnheader "ID" [ref=e28]
            - columnheader "User" [ref=e29]
            - columnheader "Subject" [ref=e30]
            - columnheader "Message" [ref=e31]
            - columnheader "Type" [ref=e32]
            - columnheader "Status" [ref=e33]
            - columnheader "Created" [ref=e34]
            - columnheader [ref=e35]
        - rowgroup [ref=e36]:
          - 'row "1 2 Your order has been confirmed! Hi John, your order #1 has been confirmed. Total: $1999.99. EMAIL SENT 3/20/2026 Delete" [ref=e37]':
            - cell "1" [ref=e38]
            - cell "2" [ref=e39]
            - cell "Your order has been confirmed!" [ref=e40]
            - 'cell "Hi John, your order #1 has been confirmed. Total: $1999.99." [ref=e41]'
            - cell "EMAIL" [ref=e42]
            - cell "SENT" [ref=e43]
            - cell "3/20/2026" [ref=e44]
            - cell "Delete" [ref=e45]:
              - button "Delete" [ref=e46] [cursor=pointer]
          - 'row "2 2 Your order is on the way! Hi John, your order #1 has been shipped. Tracking: FDX-123456. EMAIL SENT 3/20/2026 Delete" [ref=e47]':
            - cell "2" [ref=e48]
            - cell "2" [ref=e49]
            - cell "Your order is on the way!" [ref=e50]
            - 'cell "Hi John, your order #1 has been shipped. Tracking: FDX-123456." [ref=e51]'
            - cell "EMAIL" [ref=e52]
            - cell "SENT" [ref=e53]
            - cell "3/20/2026" [ref=e54]
            - cell "Delete" [ref=e55]:
              - button "Delete" [ref=e56] [cursor=pointer]
          - 'row "3 3 Your order has been confirmed! Hi Jane, your order #2 has been confirmed. Total: $869.98. EMAIL SENT 3/20/2026 Delete" [ref=e57]':
            - cell "3" [ref=e58]
            - cell "3" [ref=e59]
            - cell "Your order has been confirmed!" [ref=e60]
            - 'cell "Hi Jane, your order #2 has been confirmed. Total: $869.98." [ref=e61]'
            - cell "EMAIL" [ref=e62]
            - cell "SENT" [ref=e63]
            - cell "3/20/2026" [ref=e64]
            - cell "Delete" [ref=e65]:
              - button "Delete" [ref=e66] [cursor=pointer]
          - 'row "4 5 Your order has been confirmed! Hi Charlie, your order #3 has been confirmed. Total: $54.98. EMAIL PENDING 3/20/2026 Delete" [ref=e67]':
            - cell "4" [ref=e68]
            - cell "5" [ref=e69]
            - cell "Your order has been confirmed!" [ref=e70]
            - 'cell "Hi Charlie, your order #3 has been confirmed. Total: $54.98." [ref=e71]'
            - cell "EMAIL" [ref=e72]
            - cell "PENDING" [ref=e73]
            - cell "3/20/2026" [ref=e74]
            - cell "Delete" [ref=e75]:
              - button "Delete" [ref=e76] [cursor=pointer]
```

# Test source

```ts
  1  | // @ts-check
  2  | const { test, expect } = require('@playwright/test');
  3  | const { NotificationsPage } = require('../../pages/NotificationsPage');
  4  | 
  5  | test.describe('Notifications UI', () => {
  6  | 
  7  |   test('shows the Notifications page heading', async ({ page }) => {
  8  |     const notifPage = new NotificationsPage(page);
  9  |     await notifPage.goto();
> 10 |     await expect(page.getByRole('heading', { name: /notifications/i })).toBeVisible();
     |                                                                         ^ Error: expect(locator).toBeVisible() failed
  11 |   });
  12 | 
  13 |   test('sends an EMAIL notification and shows it in the table', async ({ page }) => {
  14 |     const notifPage = new NotificationsPage(page);
  15 |     await notifPage.goto();
  16 | 
  17 |     const msg = `UI Email Test ${Date.now()}`;
  18 |     await notifPage.sendNotification(1, msg, 'EMAIL');
  19 | 
  20 |     await expect(page.locator('table')).toContainText(msg);
  21 |     await expect(page.locator('table')).toContainText('EMAIL');
  22 |   });
  23 | 
  24 |   test('sends a PUSH notification', async ({ page }) => {
  25 |     const notifPage = new NotificationsPage(page);
  26 |     await notifPage.goto();
  27 | 
  28 |     const msg = `UI Push Test ${Date.now()}`;
  29 |     await notifPage.sendNotification(1, msg, 'PUSH');
  30 | 
  31 |     await expect(page.locator('table')).toContainText(msg);
  32 |     await expect(page.locator('table')).toContainText('PUSH');
  33 |   });
  34 | 
  35 |   test('sends an IN_APP notification', async ({ page }) => {
  36 |     const notifPage = new NotificationsPage(page);
  37 |     await notifPage.goto();
  38 | 
  39 |     const msg = `UI In-App Test ${Date.now()}`;
  40 |     await notifPage.sendNotification(1, msg, 'IN_APP');
  41 | 
  42 |     await expect(page.locator('table')).toContainText(msg);
  43 |     await expect(page.locator('table')).toContainText('IN_APP');
  44 |   });
  45 | 
  46 |   test('type dropdown contains all four options', async ({ page }) => {
  47 |     const notifPage = new NotificationsPage(page);
  48 |     await notifPage.goto();
  49 | 
  50 |     const options = await notifPage.typeSelect.locator('option').allTextContents();
  51 |     expect(options).toContain('EMAIL');
  52 |     expect(options).toContain('SMS');
  53 |     expect(options).toContain('PUSH');
  54 |     expect(options).toContain('IN_APP');
  55 |   });
  56 | 
  57 |   test('deletes a notification', async ({ page }) => {
  58 |     const notifPage = new NotificationsPage(page);
  59 |     await notifPage.goto();
  60 | 
  61 |     const countBefore = await notifPage.getNotificationCount();
  62 |     if (countBefore === 0) {
  63 |       await notifPage.sendNotification(1, 'To be deleted', 'SMS');
  64 |     }
  65 | 
  66 |     page.on('dialog', dialog => dialog.accept());
  67 |     const rows = await page.locator('tbody tr').all();
  68 |     await rows[0].getByRole('button', { name: 'Delete' }).click();
  69 |     await page.waitForLoadState('networkidle');
  70 | 
  71 |     const countAfter = await notifPage.getNotificationCount();
  72 |     expect(countAfter).toBeLessThan(countBefore || 1);
  73 |   });
  74 | });
  75 | 
```