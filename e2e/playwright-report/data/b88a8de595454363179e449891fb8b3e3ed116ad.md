# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\dashboard.ui.spec.js >> Dashboard UI >> loads the dashboard and shows all service cards
- Location: tests\ui\dashboard.ui.spec.js:6:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=Users')
Expected: visible
Error: strict mode violation: locator('text=Users') resolved to 2 elements:
    1) <a class="" href="/users" data-discover="true">Users</a> aka getByRole('link', { name: 'Users' })
    2) <div>Users</div> aka getByRole('main').getByText('Users')

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('text=Users')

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
      - heading "Dashboard" [level=1] [ref=e14]
      - paragraph [ref=e15]: Overview of all microservices
      - generic [ref=e16]:
        - generic [ref=e17]:
          - generic [ref=e18]: "6"
          - generic [ref=e19]: Users
        - generic [ref=e20]:
          - generic [ref=e21]: "5"
          - generic [ref=e22]: Products
        - generic [ref=e23]:
          - generic [ref=e24]: "9"
          - generic [ref=e25]: Orders
        - generic [ref=e26]:
          - generic [ref=e27]: "3"
          - generic [ref=e28]: Payments
        - generic [ref=e29]:
          - generic [ref=e30]: "4"
          - generic [ref=e31]: Notifications
```

# Test source

```ts
  1  | // @ts-check
  2  | const { test, expect } = require('@playwright/test');
  3  | 
  4  | test.describe('Dashboard UI', () => {
  5  | 
  6  |   test('loads the dashboard and shows all service cards', async ({ page }) => {
  7  |     await page.goto('/');
  8  |     await page.waitForLoadState('networkidle');
  9  | 
  10 |     await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
> 11 |     await expect(page.locator('text=Users')).toBeVisible();
     |                                              ^ Error: expect(locator).toBeVisible() failed
  12 |     await expect(page.locator('text=Products')).toBeVisible();
  13 |     await expect(page.locator('text=Orders')).toBeVisible();
  14 |     await expect(page.locator('text=Payments')).toBeVisible();
  15 |     await expect(page.locator('text=Notifications')).toBeVisible();
  16 |   });
  17 | 
  18 |   test('navbar links navigate to correct pages', async ({ page }) => {
  19 |     await page.goto('/');
  20 | 
  21 |     await page.getByRole('link', { name: /users/i }).click();
  22 |     await expect(page).toHaveURL(/\/users/);
  23 | 
  24 |     await page.getByRole('link', { name: /products/i }).click();
  25 |     await expect(page).toHaveURL(/\/products/);
  26 | 
  27 |     await page.getByRole('link', { name: /orders/i }).click();
  28 |     await expect(page).toHaveURL(/\/orders/);
  29 | 
  30 |     await page.getByRole('link', { name: /payments/i }).click();
  31 |     await expect(page).toHaveURL(/\/payments/);
  32 | 
  33 |     await page.getByRole('link', { name: /notifications/i }).click();
  34 |     await expect(page).toHaveURL(/\/notifications/);
  35 |   });
  36 | });
  37 | 
```