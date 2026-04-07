// @ts-check
const { test, expect } = require('@playwright/test');

const PAYMENTS = 'http://localhost:8080/api/payments';

let createdPaymentId;

test.describe('Payments API', () => {

  test('GET /api/payments — returns 200 and an array', async ({ request }) => {
    const res = await request.get(PAYMENTS);
    expect(res.status()).toBe(200);
    expect(Array.isArray(await res.json())).toBeTruthy();
  });

  test('POST /api/payments — creates a PENDING payment', async ({ request }) => {
    const res = await request.post(PAYMENTS, {
      data: { orderId: 1, userId: 1, amount: 99.99, paymentMethod: 'paypal' },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.id).toBeDefined();
    expect(body.status).toBe('PENDING');
    expect(body.currency).toBe('USD');
    expect(parseFloat(body.amount)).toBe(99.99);
    createdPaymentId = body.id;
  });

  test('GET /api/payments/:id — returns the created payment', async ({ request }) => {
    test.skip(!createdPaymentId, 'Depends on POST test');
    const res = await request.get(`${PAYMENTS}/${createdPaymentId}`);
    expect(res.status()).toBe(200);
    expect((await res.json()).id).toBe(createdPaymentId);
  });

  test('POST /api/payments/:id/process — marks payment as COMPLETED', async ({ request }) => {
    test.skip(!createdPaymentId, 'Depends on POST test');
    const res = await request.post(`${PAYMENTS}/${createdPaymentId}/process`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.status).toBe('COMPLETED');
    expect(body.paidAt).toBeDefined();
  });

  test('POST /api/payments/:id/process — cannot process non-PENDING payment', async ({ request }) => {
    test.skip(!createdPaymentId, 'Depends on POST test');
    // Already COMPLETED — processing again should fail
    const res = await request.post(`${PAYMENTS}/${createdPaymentId}/process`);
    expect(res.status()).toBe(409);
  });

  test('POST /api/payments — missing userId returns 400', async ({ request }) => {
    const res = await request.post(PAYMENTS, {
      data: { orderId: 1, amount: 50.00, paymentMethod: 'paypal' },
    });
    expect(res.status()).toBe(400);
  });

  test('GET /api/payments/99999 — not found returns 404', async ({ request }) => {
    const res = await request.get(`${PAYMENTS}/99999`);
    expect(res.status()).toBe(404);
  });

  test('DELETE /api/payments/:id — deletes the payment', async ({ request }) => {
    test.skip(!createdPaymentId, 'Depends on POST test');
    const res = await request.delete(`${PAYMENTS}/${createdPaymentId}`);
    expect(res.status()).toBe(204);
  });
});
