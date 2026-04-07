// @ts-check
const { test, expect } = require('@playwright/test');

const BASE = 'http://localhost:8080/api/products';

let createdProductId;

test.describe('Products API', () => {

  test('GET /api/products — returns 200 and an array', async ({ request }) => {
    const res = await request.get(BASE);
    expect(res.status()).toBe(200);
    expect(Array.isArray(await res.json())).toBeTruthy();
  });

  test('POST /api/products — creates a new product', async ({ request }) => {
    const res = await request.post(BASE, {
      data: {
        name:  'Playwright Test Product',
        price: 29.99,
        stock: 100,
        description: 'Created by Playwright',
      },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.id).toBeDefined();
    expect(body.name).toBe('Playwright Test Product');
    expect(parseFloat(body.price)).toBe(29.99);
    expect(body.stock).toBe(100);
    createdProductId = body.id;
  });

  test('GET /api/products/:id — returns the created product', async ({ request }) => {
    test.skip(!createdProductId, 'Depends on POST test');
    const res = await request.get(`${BASE}/${createdProductId}`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe(createdProductId);
    expect(body.name).toBe('Playwright Test Product');
  });

  test('PATCH /api/products/:id/stock — updates stock correctly', async ({ request }) => {
    test.skip(!createdProductId, 'Depends on POST test');
    const res = await request.patch(`${BASE}/${createdProductId}/stock?quantity=-10`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.stock).toBe(90);
  });

  test('PATCH /api/products/:id/stock — insufficient stock returns 400', async ({ request }) => {
    test.skip(!createdProductId, 'Depends on POST test');
    const res = await request.patch(`${BASE}/${createdProductId}/stock?quantity=-99999`);
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.message).toContain('Insufficient stock');
  });

  test('POST /api/products — missing price returns 400', async ({ request }) => {
    const res = await request.post(BASE, { data: { name: 'No Price', stock: 10 } });
    expect(res.status()).toBe(400);
  });

  test('GET /api/products/99999 — not found returns 404', async ({ request }) => {
    const res = await request.get(`${BASE}/99999`);
    expect(res.status()).toBe(404);
  });

  test('DELETE /api/products/:id — deletes the created product', async ({ request }) => {
    test.skip(!createdProductId, 'Depends on POST test');
    const res = await request.delete(`${BASE}/${createdProductId}`);
    expect(res.status()).toBe(204);
  });
});
