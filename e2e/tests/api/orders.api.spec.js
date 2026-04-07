// @ts-check
const { test, expect } = require('@playwright/test');

const USERS    = 'http://localhost:8080/api/users';
const PRODUCTS = 'http://localhost:8080/api/products';
const ORDERS   = 'http://localhost:8080/api/orders';

let userId, productId, orderId;

test.describe('Orders API', () => {

  test.beforeAll(async ({ request }) => {
    // Create a user and product to use in order tests
    const userRes = await request.post(USERS, {
      data: { username: 'order_tester', email: `order_${Date.now()}@test.com`, password: 'pass123' },
    });
    userId = (await userRes.json()).id;

    const prodRes = await request.post(PRODUCTS, {
      data: { name: 'Order Test Product', price: 50.00, stock: 50 },
    });
    productId = (await prodRes.json()).id;
  });

  test.afterAll(async ({ request }) => {
    if (userId)    await request.delete(`${USERS}/${userId}`);
    if (productId) await request.delete(`${PRODUCTS}/${productId}`);
  });

  test('GET /api/orders — returns 200 and an array', async ({ request }) => {
    const res = await request.get(ORDERS);
    expect(res.status()).toBe(200);
    expect(Array.isArray(await res.json())).toBeTruthy();
  });

  test('POST /api/orders — places a new order', async ({ request }) => {
    const res = await request.post(ORDERS, {
      data: { userId, productId, quantity: 2 },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.id).toBeDefined();
    expect(body.userId).toBe(userId);
    expect(body.status).toBe('PENDING');
    expect(parseFloat(body.totalPrice)).toBe(100.00);
    expect(body.items).toHaveLength(1);
    expect(body.items[0].productId).toBe(productId);
    expect(body.items[0].quantity).toBe(2);
    orderId = body.id;
  });

  test('GET /api/orders/:id — returns the created order', async ({ request }) => {
    test.skip(!orderId, 'Depends on POST test');
    const res = await request.get(`${ORDERS}/${orderId}`);
    expect(res.status()).toBe(200);
    expect((await res.json()).id).toBe(orderId);
  });

  test('PATCH /api/orders/:id/status — updates order status', async ({ request }) => {
    test.skip(!orderId, 'Depends on POST test');
    const res = await request.patch(`${ORDERS}/${orderId}/status?status=CONFIRMED`);
    expect(res.status()).toBe(200);
    expect((await res.json()).status).toBe('CONFIRMED');
  });

  test('POST /api/orders — insufficient stock returns 400', async ({ request }) => {
    const res = await request.post(ORDERS, {
      data: { userId, productId, quantity: 999999 },
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.message).toContain('Insufficient stock');
  });

  test('GET /api/orders/99999 — not found returns 404', async ({ request }) => {
    const res = await request.get(`${ORDERS}/99999`);
    expect(res.status()).toBe(404);
  });

  test('DELETE /api/orders/:id — deletes the order', async ({ request }) => {
    test.skip(!orderId, 'Depends on POST test');
    const res = await request.delete(`${ORDERS}/${orderId}`);
    expect(res.status()).toBe(204);
  });
});
