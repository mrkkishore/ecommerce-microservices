# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\products.ui.spec.js >> Products UI >> shows the Products page heading and table
- Location: tests\ui\products.ui.spec.js:9:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /products/i })
Expected: visible
Error: strict mode violation: getByRole('heading', { name: /products/i }) resolved to 2 elements:
    1) <h1>Products</h1> aka getByRole('heading', { name: 'Products', exact: true })
    2) <h2>All Products</h2> aka getByRole('heading', { name: 'All Products' })

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByRole('heading', { name: /products/i })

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
      - heading "Products" [level=1] [ref=e14]
      - generic [ref=e15]:
        - heading "Add Product" [level=2] [ref=e16]
        - generic [ref=e17]:
          - textbox "Name" [ref=e18]
          - textbox "Description" [ref=e19]
          - spinbutton [ref=e20]
          - spinbutton [ref=e21]
          - button "Add" [ref=e22] [cursor=pointer]
      - heading "All Products" [level=2] [ref=e23]
      - table [ref=e25]:
        - rowgroup [ref=e26]:
          - row "ID Name Description Price Stock Created" [ref=e27]:
            - columnheader "ID" [ref=e28]
            - columnheader "Name" [ref=e29]
            - columnheader "Description" [ref=e30]
            - columnheader "Price" [ref=e31]
            - columnheader "Stock" [ref=e32]
            - columnheader "Created" [ref=e33]
            - columnheader [ref=e34]
        - rowgroup [ref=e35]:
          - row "2 Samsung Galaxy S24 Samsung Galaxy S24 256GB $849.99 40 3/20/2026 Delete" [ref=e36]:
            - cell "2" [ref=e37]
            - cell "Samsung Galaxy S24" [ref=e38]
            - cell "Samsung Galaxy S24 256GB" [ref=e39]
            - cell "$849.99" [ref=e40]
            - cell "40" [ref=e41]
            - cell "3/20/2026" [ref=e42]
            - cell "Delete" [ref=e43]:
              - button "Delete" [ref=e44] [cursor=pointer]
          - row "3 MacBook Pro 14 Apple MacBook Pro M3 14-inch $1999.99 20 3/20/2026 Delete" [ref=e45]:
            - cell "3" [ref=e46]
            - cell "MacBook Pro 14" [ref=e47]
            - cell "Apple MacBook Pro M3 14-inch" [ref=e48]
            - cell "$1999.99" [ref=e49]
            - cell "20" [ref=e50]
            - cell "3/20/2026" [ref=e51]
            - cell "Delete" [ref=e52]:
              - button "Delete" [ref=e53] [cursor=pointer]
          - row "4 Dell XPS 15 Dell XPS 15 Intel i9 $1599.99 25 3/20/2026 Delete" [ref=e54]:
            - cell "4" [ref=e55]
            - cell "Dell XPS 15" [ref=e56]
            - cell "Dell XPS 15 Intel i9" [ref=e57]
            - cell "$1599.99" [ref=e58]
            - cell "25" [ref=e59]
            - cell "3/20/2026" [ref=e60]
            - cell "Delete" [ref=e61]:
              - button "Delete" [ref=e62] [cursor=pointer]
          - row "5 Classic White Tee Unisex 100% cotton t-shirt $19.99 200 3/20/2026 Delete" [ref=e63]:
            - cell "5" [ref=e64]
            - cell "Classic White Tee" [ref=e65]
            - cell "Unisex 100% cotton t-shirt" [ref=e66]
            - cell "$19.99" [ref=e67]
            - cell "200" [ref=e68]
            - cell "3/20/2026" [ref=e69]
            - cell "Delete" [ref=e70]:
              - button "Delete" [ref=e71] [cursor=pointer]
          - row "6 Clean Code By Robert C. Martin $34.99 100 3/20/2026 Delete" [ref=e72]:
            - cell "6" [ref=e73]
            - cell "Clean Code" [ref=e74]
            - cell "By Robert C. Martin" [ref=e75]
            - cell "$34.99" [ref=e76]
            - cell "100" [ref=e77]
            - cell "3/20/2026" [ref=e78]
            - cell "Delete" [ref=e79]:
              - button "Delete" [ref=e80] [cursor=pointer]
```

# Test source

```ts
  1  | // @ts-check
  2  | const { test, expect } = require('@playwright/test');
  3  | const { ProductsPage } = require('../../pages/ProductsPage');
  4  | 
  5  | const PRODUCT_NAME = `UI Product ${Date.now()}`;
  6  | 
  7  | test.describe('Products UI', () => {
  8  | 
  9  |   test('shows the Products page heading and table', async ({ page }) => {
  10 |     const productsPage = new ProductsPage(page);
  11 |     await productsPage.goto();
> 12 |     await expect(page.getByRole('heading', { name: /products/i })).toBeVisible();
     |                                                                    ^ Error: expect(locator).toBeVisible() failed
  13 |     await expect(page.locator('table')).toBeVisible();
  14 |   });
  15 | 
  16 |   test('creates a product and shows it in the table', async ({ page }) => {
  17 |     const productsPage = new ProductsPage(page);
  18 |     await productsPage.goto();
  19 | 
  20 |     await productsPage.createProduct(PRODUCT_NAME, 49.99, 25, 'A UI test product');
  21 | 
  22 |     await expect(page.locator('table')).toContainText(PRODUCT_NAME);
  23 |     await expect(page.locator('table')).toContainText('$49.99');
  24 |     await expect(page.locator('table')).toContainText('25');
  25 |   });
  26 | 
  27 |   test('shows error when price is missing', async ({ page }) => {
  28 |     const productsPage = new ProductsPage(page);
  29 |     await productsPage.goto();
  30 | 
  31 |     await productsPage.nameInput.fill('No Price Product');
  32 |     await productsPage.stockInput.fill('10');
  33 |     await productsPage.submitBtn.click();
  34 | 
  35 |     // HTML5 validation prevents submit — stays on same page
  36 |     await expect(page).toHaveURL(/\/products/);
  37 |   });
  38 | 
  39 |   test('deletes a product from the table', async ({ page }) => {
  40 |     const productsPage = new ProductsPage(page);
  41 |     await productsPage.goto();
  42 | 
  43 |     await expect(page.locator('table')).toContainText(PRODUCT_NAME);
  44 | 
  45 |     page.on('dialog', dialog => dialog.accept());
  46 |     const row = page.locator('tr', { hasText: PRODUCT_NAME });
  47 |     await row.getByRole('button', { name: 'Delete' }).click();
  48 |     await page.waitForLoadState('networkidle');
  49 | 
  50 |     await expect(page.locator('table')).not.toContainText(PRODUCT_NAME);
  51 |   });
  52 | });
  53 | 
```