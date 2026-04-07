# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\users.ui.spec.js >> Users UI >> shows the Users page heading and table
- Location: tests\ui\users.ui.spec.js:11:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /users/i })
Expected: visible
Error: strict mode violation: getByRole('heading', { name: /users/i }) resolved to 2 elements:
    1) <h1>Users</h1> aka getByRole('heading', { name: 'Users', exact: true })
    2) <h2>All Users</h2> aka getByRole('heading', { name: 'All Users' })

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByRole('heading', { name: /users/i })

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
      - heading "Users" [level=1] [ref=e14]
      - generic [ref=e15]:
        - heading "Create User" [level=2] [ref=e16]
        - generic [ref=e17]:
          - textbox "Username" [ref=e18]
          - textbox "Email" [ref=e19]
          - textbox "Password" [ref=e20]
          - button "Create" [ref=e21] [cursor=pointer]
      - heading "All Users" [level=2] [ref=e22]
      - table [ref=e24]:
        - rowgroup [ref=e25]:
          - row "ID Username Email Created" [ref=e26]:
            - columnheader "ID" [ref=e27]
            - columnheader "Username" [ref=e28]
            - columnheader "Email" [ref=e29]
            - columnheader "Created" [ref=e30]
            - columnheader [ref=e31]
        - rowgroup [ref=e32]:
          - row "1 admin_user admin@example.com 3/20/2026 Delete" [ref=e33]:
            - cell "1" [ref=e34]
            - cell "admin_user" [ref=e35]
            - cell "admin@example.com" [ref=e36]
            - cell "3/20/2026" [ref=e37]
            - cell "Delete" [ref=e38]:
              - button "Delete" [ref=e39] [cursor=pointer]
          - row "2 john_doe john@example.com 3/20/2026 Delete" [ref=e40]:
            - cell "2" [ref=e41]
            - cell "john_doe" [ref=e42]
            - cell "john@example.com" [ref=e43]
            - cell "3/20/2026" [ref=e44]
            - cell "Delete" [ref=e45]:
              - button "Delete" [ref=e46] [cursor=pointer]
          - row "3 jane_smith jane@example.com 3/20/2026 Delete" [ref=e47]:
            - cell "3" [ref=e48]
            - cell "jane_smith" [ref=e49]
            - cell "jane@example.com" [ref=e50]
            - cell "3/20/2026" [ref=e51]
            - cell "Delete" [ref=e52]:
              - button "Delete" [ref=e53] [cursor=pointer]
          - row "4 vendor_bob bob@example.com 3/20/2026 Delete" [ref=e54]:
            - cell "4" [ref=e55]
            - cell "vendor_bob" [ref=e56]
            - cell "bob@example.com" [ref=e57]
            - cell "3/20/2026" [ref=e58]
            - cell "Delete" [ref=e59]:
              - button "Delete" [ref=e60] [cursor=pointer]
          - row "5 charlie_b charlie@example.com 3/20/2026 Delete" [ref=e61]:
            - cell "5" [ref=e62]
            - cell "charlie_b" [ref=e63]
            - cell "charlie@example.com" [ref=e64]
            - cell "3/20/2026" [ref=e65]
            - cell "Delete" [ref=e66]:
              - button "Delete" [ref=e67] [cursor=pointer]
          - row "9 u1 dup_1775358420964@test.com 4/4/2026 Delete" [ref=e68]:
            - cell "9" [ref=e69]
            - cell "u1" [ref=e70]
            - cell "dup_1775358420964@test.com" [ref=e71]
            - cell "4/4/2026" [ref=e72]
            - cell "Delete" [ref=e73]:
              - button "Delete" [ref=e74] [cursor=pointer]
```

# Test source

```ts
  1  | // @ts-check
  2  | const { test, expect } = require('@playwright/test');
  3  | const { UsersPage } = require('../../pages/UsersPage');
  4  | 
  5  | const TEST_USERNAME = 'ui_test_user';
  6  | const TEST_EMAIL    = `ui_${Date.now()}@test.com`;
  7  | const TEST_PASSWORD = 'uipass123';
  8  | 
  9  | test.describe('Users UI', () => {
  10 | 
  11 |   test('shows the Users page heading and table', async ({ page }) => {
  12 |     const usersPage = new UsersPage(page);
  13 |     await usersPage.goto();
> 14 |     await expect(page.getByRole('heading', { name: /users/i })).toBeVisible();
     |                                                                 ^ Error: expect(locator).toBeVisible() failed
  15 |     await expect(page.locator('table')).toBeVisible();
  16 |   });
  17 | 
  18 |   test('creates a user and shows it in the table', async ({ page }) => {
  19 |     const usersPage = new UsersPage(page);
  20 |     await usersPage.goto();
  21 | 
  22 |     await usersPage.createUser(TEST_USERNAME, TEST_EMAIL, TEST_PASSWORD);
  23 | 
  24 |     await expect(page.locator('table')).toContainText(TEST_USERNAME);
  25 |     await expect(page.locator('table')).toContainText(TEST_EMAIL);
  26 |   });
  27 | 
  28 |   test('shows error for duplicate email', async ({ page }) => {
  29 |     const usersPage = new UsersPage(page);
  30 |     await usersPage.goto();
  31 | 
  32 |     // Try creating with same email again
  33 |     await usersPage.createUser('another_user', TEST_EMAIL, 'pass123');
  34 | 
  35 |     await expect(page.locator('text=Email already in use')).toBeVisible();
  36 |   });
  37 | 
  38 |   test('shows error when required fields are missing', async ({ page }) => {
  39 |     const usersPage = new UsersPage(page);
  40 |     await usersPage.goto();
  41 | 
  42 |     // Try to submit without filling anything — HTML5 validation kicks in
  43 |     await usersPage.submitBtn.click();
  44 |     // Form should NOT submit (browser native validation)
  45 |     await expect(page).toHaveURL(/\/users/);
  46 |   });
  47 | 
  48 |   test('deletes a user from the table', async ({ page }) => {
  49 |     const usersPage = new UsersPage(page);
  50 |     await usersPage.goto();
  51 | 
  52 |     // Confirm the user is present
  53 |     await expect(page.locator('table')).toContainText(TEST_EMAIL);
  54 | 
  55 |     // Set up dialog handler before clicking delete
  56 |     page.on('dialog', dialog => dialog.accept());
  57 |     const row = page.locator('tr', { hasText: TEST_EMAIL });
  58 |     await row.getByRole('button', { name: 'Delete' }).click();
  59 |     await page.waitForLoadState('networkidle');
  60 | 
  61 |     await expect(page.locator('table')).not.toContainText(TEST_EMAIL);
  62 |   });
  63 | });
  64 | 
```