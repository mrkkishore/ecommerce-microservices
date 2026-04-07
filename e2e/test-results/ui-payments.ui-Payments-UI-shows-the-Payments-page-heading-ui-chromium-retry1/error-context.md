# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\payments.ui.spec.js >> Payments UI >> shows the Payments page heading
- Location: tests\ui\payments.ui.spec.js:7:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /payments/i })
Expected: visible
Error: strict mode violation: getByRole('heading', { name: /payments/i }) resolved to 2 elements:
    1) <h1>Payments</h1> aka getByRole('heading', { name: 'Payments', exact: true })
    2) <h2>All Payments</h2> aka getByRole('heading', { name: 'All Payments' })

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByRole('heading', { name: /payments/i })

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
      - heading "Payments" [level=1] [ref=e14]
      - generic [ref=e15]:
        - heading "Create Payment" [level=2] [ref=e16]
        - generic [ref=e17]:
          - spinbutton [ref=e18]
          - spinbutton [ref=e19]
          - spinbutton [ref=e20]
          - combobox [ref=e21]:
            - option "Select method…" [selected]
            - option "credit_card"
            - option "debit_card"
            - option "paypal"
            - option "bank_transfer"
            - option "crypto"
          - button "Create" [ref=e22] [cursor=pointer]
      - heading "All Payments" [level=2] [ref=e23]
      - table [ref=e25]:
        - rowgroup [ref=e26]:
          - row "ID Order User Amount Currency Method Status Created Actions" [ref=e27]:
            - columnheader "ID" [ref=e28]
            - columnheader "Order" [ref=e29]
            - columnheader "User" [ref=e30]
            - columnheader "Amount" [ref=e31]
            - columnheader "Currency" [ref=e32]
            - columnheader "Method" [ref=e33]
            - columnheader "Status" [ref=e34]
            - columnheader "Created" [ref=e35]
            - columnheader "Actions" [ref=e36]
            - columnheader [ref=e37]
        - rowgroup [ref=e38]:
          - row "1 1 2 $1999.99 USD credit_card COMPLETED 3/20/2026 Delete" [ref=e39]:
            - cell "1" [ref=e40]
            - cell "1" [ref=e41]
            - cell "2" [ref=e42]
            - cell "$1999.99" [ref=e43]
            - cell "USD" [ref=e44]
            - cell "credit_card" [ref=e45]
            - cell "COMPLETED" [ref=e46]
            - cell "3/20/2026" [ref=e47]
            - cell [ref=e48]
            - cell "Delete" [ref=e49]:
              - button "Delete" [ref=e50] [cursor=pointer]
          - row "2 2 3 $869.98 USD paypal COMPLETED 3/20/2026 Delete" [ref=e51]:
            - cell "2" [ref=e52]
            - cell "2" [ref=e53]
            - cell "3" [ref=e54]
            - cell "$869.98" [ref=e55]
            - cell "USD" [ref=e56]
            - cell "paypal" [ref=e57]
            - cell "COMPLETED" [ref=e58]
            - cell "3/20/2026" [ref=e59]
            - cell [ref=e60]
            - cell "Delete" [ref=e61]:
              - button "Delete" [ref=e62] [cursor=pointer]
          - row "3 3 5 $54.98 USD debit_card PENDING 3/20/2026 Complete Fail Delete" [ref=e63]:
            - cell "3" [ref=e64]
            - cell "3" [ref=e65]
            - cell "5" [ref=e66]
            - cell "$54.98" [ref=e67]
            - cell "USD" [ref=e68]
            - cell "debit_card" [ref=e69]
            - cell "PENDING" [ref=e70]
            - cell "3/20/2026" [ref=e71]
            - cell "Complete Fail" [ref=e72]:
              - generic [ref=e73]:
                - button "Complete" [ref=e74] [cursor=pointer]
                - button "Fail" [ref=e75] [cursor=pointer]
            - cell "Delete" [ref=e76]:
              - button "Delete" [ref=e77] [cursor=pointer]
```

# Test source

```ts
  1  | // @ts-check
  2  | const { test, expect } = require('@playwright/test');
  3  | const { PaymentsPage } = require('../../pages/PaymentsPage');
  4  | 
  5  | test.describe('Payments UI', () => {
  6  | 
  7  |   test('shows the Payments page heading', async ({ page }) => {
  8  |     const paymentsPage = new PaymentsPage(page);
  9  |     await paymentsPage.goto();
> 10 |     await expect(page.getByRole('heading', { name: /payments/i })).toBeVisible();
     |                                                                    ^ Error: expect(locator).toBeVisible() failed
  11 |   });
  12 | 
  13 |   test('method dropdown contains all valid options', async ({ page }) => {
  14 |     const paymentsPage = new PaymentsPage(page);
  15 |     await paymentsPage.goto();
  16 | 
  17 |     const options = await paymentsPage.methodSelect.locator('option').allTextContents();
  18 |     expect(options).toContain('credit_card');
  19 |     expect(options).toContain('debit_card');
  20 |     expect(options).toContain('paypal');
  21 |     expect(options).toContain('bank_transfer');
  22 |     expect(options).toContain('crypto');
  23 |   });
  24 | 
  25 |   test('creates a payment and shows it in the table', async ({ page }) => {
  26 |     const paymentsPage = new PaymentsPage(page);
  27 |     await paymentsPage.goto();
  28 | 
  29 |     const countBefore = await paymentsPage.getPaymentCount();
  30 |     await paymentsPage.createPayment(1, 1, 75.00, 'paypal');
  31 |     const countAfter = await paymentsPage.getPaymentCount();
  32 | 
  33 |     expect(countAfter).toBeGreaterThan(countBefore);
  34 |     await expect(page.locator('table')).toContainText('paypal');
  35 |     await expect(page.locator('table')).toContainText('$75.00');
  36 |   });
  37 | 
  38 |   test('shows Complete and Fail buttons for PENDING payments', async ({ page }) => {
  39 |     const paymentsPage = new PaymentsPage(page);
  40 |     await paymentsPage.goto();
  41 | 
  42 |     // Create a new PENDING payment
  43 |     await paymentsPage.createPayment(1, 1, 25.00, 'paypal');
  44 | 
  45 |     await expect(page.locator('button', { hasText: 'Complete' }).first()).toBeVisible();
  46 |     await expect(page.locator('button', { hasText: 'Fail' }).first()).toBeVisible();
  47 |   });
  48 | });
  49 | 
```