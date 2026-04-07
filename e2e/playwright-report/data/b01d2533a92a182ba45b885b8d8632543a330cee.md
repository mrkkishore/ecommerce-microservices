# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\orders.api.spec.js >> Orders API >> POST /api/orders — places a new order
- Location: tests\api\orders.api.spec.js:36:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 404
```

# Test source

```ts
  1  | // @ts-check
  2  | const { test, expect } = require('@playwright/test');
  3  | 
  4  | const USERS    = 'http://localhost:8080/api/users';
  5  | const PRODUCTS = 'http://localhost:8080/api/products';
  6  | const ORDERS   = 'http://localhost:8080/api/orders';
  7  | 
  8  | let userId, productId, orderId;
  9  | 
  10 | test.describe('Orders API', () => {
  11 | 
  12 |   test.beforeAll(async ({ request }) => {
  13 |     // Create a user and product to use in order tests
  14 |     const userRes = await request.post(USERS, {
  15 |       data: { username: 'order_tester', email: `order_${Date.now()}@test.com`, password: 'pass123' },
  16 |     });
  17 |     userId = (await userRes.json()).id;
  18 | 
  19 |     const prodRes = await request.post(PRODUCTS, {
  20 |       data: { name: 'Order Test Product', price: 50.00, stock: 50 },
  21 |     });
  22 |     productId = (await prodRes.json()).id;
  23 |   });
  24 | 
  25 |   test.afterAll(async ({ request }) => {
  26 |     if (userId)    await request.delete(`${USERS}/${userId}`);
  27 |     if (productId) await request.delete(`${PRODUCTS}/${productId}`);
  28 |   });
  29 | 
  30 |   test('GET /api/orders — returns 200 and an array', async ({ request }) => {
  31 |     const res = await request.get(ORDERS);
  32 |     expect(res.status()).toBe(200);
  33 |     expect(Array.isArray(await res.json())).toBeTruthy();
  34 |   });
  35 | 
  36 |   test('POST /api/orders — places a new order', async ({ request }) => {
  37 |     const res = await request.post(ORDERS, {
  38 |       data: { userId, productId, quantity: 2 },
  39 |     });
> 40 |     expect(res.status()).toBe(201);
     |                          ^ Error: expect(received).toBe(expected) // Object.is equality
  41 |     const body = await res.json();
  42 |     expect(body.id).toBeDefined();
  43 |     expect(body.userId).toBe(userId);
  44 |     expect(body.status).toBe('PENDING');
  45 |     expect(parseFloat(body.totalPrice)).toBe(100.00);
  46 |     expect(body.items).toHaveLength(1);
  47 |     expect(body.items[0].productId).toBe(productId);
  48 |     expect(body.items[0].quantity).toBe(2);
  49 |     orderId = body.id;
  50 |   });
  51 | 
  52 |   test('GET /api/orders/:id — returns the created order', async ({ request }) => {
  53 |     test.skip(!orderId, 'Depends on POST test');
  54 |     const res = await request.get(`${ORDERS}/${orderId}`);
  55 |     expect(res.status()).toBe(200);
  56 |     expect((await res.json()).id).toBe(orderId);
  57 |   });
  58 | 
  59 |   test('PATCH /api/orders/:id/status — updates order status', async ({ request }) => {
  60 |     test.skip(!orderId, 'Depends on POST test');
  61 |     const res = await request.patch(`${ORDERS}/${orderId}/status?status=CONFIRMED`);
  62 |     expect(res.status()).toBe(200);
  63 |     expect((await res.json()).status).toBe('CONFIRMED');
  64 |   });
  65 | 
  66 |   test('POST /api/orders — insufficient stock returns 400', async ({ request }) => {
  67 |     const res = await request.post(ORDERS, {
  68 |       data: { userId, productId, quantity: 999999 },
  69 |     });
  70 |     expect(res.status()).toBe(400);
  71 |     const body = await res.json();
  72 |     expect(body.message).toContain('Insufficient stock');
  73 |   });
  74 | 
  75 |   test('GET /api/orders/99999 — not found returns 404', async ({ request }) => {
  76 |     const res = await request.get(`${ORDERS}/99999`);
  77 |     expect(res.status()).toBe(404);
  78 |   });
  79 | 
  80 |   test('DELETE /api/orders/:id — deletes the order', async ({ request }) => {
  81 |     test.skip(!orderId, 'Depends on POST test');
  82 |     const res = await request.delete(`${ORDERS}/${orderId}`);
  83 |     expect(res.status()).toBe(204);
  84 |   });
  85 | });
  86 | 
```