# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\payments.api.spec.js >> Payments API >> POST /api/payments — creates a PENDING payment
- Location: tests\api\payments.api.spec.js:16:3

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
  4  | const PAYMENTS = 'http://localhost:8080/api/payments';
  5  | 
  6  | let createdPaymentId;
  7  | 
  8  | test.describe('Payments API', () => {
  9  | 
  10 |   test('GET /api/payments — returns 200 and an array', async ({ request }) => {
  11 |     const res = await request.get(PAYMENTS);
  12 |     expect(res.status()).toBe(200);
  13 |     expect(Array.isArray(await res.json())).toBeTruthy();
  14 |   });
  15 | 
  16 |   test('POST /api/payments — creates a PENDING payment', async ({ request }) => {
  17 |     const res = await request.post(PAYMENTS, {
  18 |       data: { orderId: 1, userId: 1, amount: 99.99, paymentMethod: 'paypal' },
  19 |     });
> 20 |     expect(res.status()).toBe(201);
     |                          ^ Error: expect(received).toBe(expected) // Object.is equality
  21 |     const body = await res.json();
  22 |     expect(body.id).toBeDefined();
  23 |     expect(body.status).toBe('PENDING');
  24 |     expect(body.currency).toBe('USD');
  25 |     expect(parseFloat(body.amount)).toBe(99.99);
  26 |     createdPaymentId = body.id;
  27 |   });
  28 | 
  29 |   test('GET /api/payments/:id — returns the created payment', async ({ request }) => {
  30 |     test.skip(!createdPaymentId, 'Depends on POST test');
  31 |     const res = await request.get(`${PAYMENTS}/${createdPaymentId}`);
  32 |     expect(res.status()).toBe(200);
  33 |     expect((await res.json()).id).toBe(createdPaymentId);
  34 |   });
  35 | 
  36 |   test('POST /api/payments/:id/process — marks payment as COMPLETED', async ({ request }) => {
  37 |     test.skip(!createdPaymentId, 'Depends on POST test');
  38 |     const res = await request.post(`${PAYMENTS}/${createdPaymentId}/process`);
  39 |     expect(res.status()).toBe(200);
  40 |     const body = await res.json();
  41 |     expect(body.status).toBe('COMPLETED');
  42 |     expect(body.paidAt).toBeDefined();
  43 |   });
  44 | 
  45 |   test('POST /api/payments/:id/process — cannot process non-PENDING payment', async ({ request }) => {
  46 |     test.skip(!createdPaymentId, 'Depends on POST test');
  47 |     // Already COMPLETED — processing again should fail
  48 |     const res = await request.post(`${PAYMENTS}/${createdPaymentId}/process`);
  49 |     expect(res.status()).toBe(409);
  50 |   });
  51 | 
  52 |   test('POST /api/payments — missing userId returns 400', async ({ request }) => {
  53 |     const res = await request.post(PAYMENTS, {
  54 |       data: { orderId: 1, amount: 50.00, paymentMethod: 'paypal' },
  55 |     });
  56 |     expect(res.status()).toBe(400);
  57 |   });
  58 | 
  59 |   test('GET /api/payments/99999 — not found returns 404', async ({ request }) => {
  60 |     const res = await request.get(`${PAYMENTS}/99999`);
  61 |     expect(res.status()).toBe(404);
  62 |   });
  63 | 
  64 |   test('DELETE /api/payments/:id — deletes the payment', async ({ request }) => {
  65 |     test.skip(!createdPaymentId, 'Depends on POST test');
  66 |     const res = await request.delete(`${PAYMENTS}/${createdPaymentId}`);
  67 |     expect(res.status()).toBe(204);
  68 |   });
  69 | });
  70 | 
```