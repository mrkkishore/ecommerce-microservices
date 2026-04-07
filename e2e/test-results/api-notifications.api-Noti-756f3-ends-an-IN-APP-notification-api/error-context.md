# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\notifications.api.spec.js >> Notifications API >> POST /api/notifications — sends an IN_APP notification
- Location: tests\api\notifications.api.spec.js:39:3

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
  4  | const BASE = 'http://localhost:8080/api/notifications';
  5  | 
  6  | let createdId;
  7  | 
  8  | test.describe('Notifications API', () => {
  9  | 
  10 |   test('GET /api/notifications — returns 200 and an array', async ({ request }) => {
  11 |     const res = await request.get(BASE);
  12 |     expect(res.status()).toBe(200);
  13 |     expect(Array.isArray(await res.json())).toBeTruthy();
  14 |   });
  15 | 
  16 |   test('POST /api/notifications — sends an EMAIL notification', async ({ request }) => {
  17 |     const res = await request.post(BASE, {
  18 |       data: { userId: 1, message: 'Hello from Playwright', type: 'EMAIL', subject: 'Test Subject' },
  19 |     });
  20 |     expect(res.status()).toBe(201);
  21 |     const body = await res.json();
  22 |     expect(body.id).toBeDefined();
  23 |     expect(body.type).toBe('EMAIL');
  24 |     expect(body.status).toBe('SENT');
  25 |     expect(body.message).toBe('Hello from Playwright');
  26 |     expect(body.subject).toBe('Test Subject');
  27 |     expect(body.sentAt).toBeDefined();
  28 |     createdId = body.id;
  29 |   });
  30 | 
  31 |   test('POST /api/notifications — sends an SMS notification', async ({ request }) => {
  32 |     const res = await request.post(BASE, {
  33 |       data: { userId: 1, message: 'SMS from Playwright', type: 'SMS' },
  34 |     });
  35 |     expect(res.status()).toBe(201);
  36 |     expect((await res.json()).type).toBe('SMS');
  37 |   });
  38 | 
  39 |   test('POST /api/notifications — sends an IN_APP notification', async ({ request }) => {
  40 |     const res = await request.post(BASE, {
  41 |       data: { userId: 1, message: 'In-app from Playwright', type: 'IN_APP' },
  42 |     });
> 43 |     expect(res.status()).toBe(201);
     |                          ^ Error: expect(received).toBe(expected) // Object.is equality
  44 |     expect((await res.json()).type).toBe('IN_APP');
  45 |   });
  46 | 
  47 |   test('GET /api/notifications/:id — returns the created notification', async ({ request }) => {
  48 |     test.skip(!createdId, 'Depends on POST test');
  49 |     const res = await request.get(`${BASE}/${createdId}`);
  50 |     expect(res.status()).toBe(200);
  51 |     expect((await res.json()).id).toBe(createdId);
  52 |   });
  53 | 
  54 |   test('POST /api/notifications — invalid type returns 400', async ({ request }) => {
  55 |     const res = await request.post(BASE, {
  56 |       data: { userId: 1, message: 'Bad type', type: 'CARRIER_PIGEON' },
  57 |     });
  58 |     expect(res.status()).toBe(400);
  59 |   });
  60 | 
  61 |   test('POST /api/notifications — missing message returns 400', async ({ request }) => {
  62 |     const res = await request.post(BASE, { data: { userId: 1, type: 'EMAIL' } });
  63 |     expect(res.status()).toBe(400);
  64 |   });
  65 | 
  66 |   test('GET /api/notifications/99999 — not found returns 404', async ({ request }) => {
  67 |     const res = await request.get(`${BASE}/99999`);
  68 |     expect(res.status()).toBe(404);
  69 |   });
  70 | 
  71 |   test('DELETE /api/notifications/:id — deletes the notification', async ({ request }) => {
  72 |     test.skip(!createdId, 'Depends on POST test');
  73 |     const res = await request.delete(`${BASE}/${createdId}`);
  74 |     expect(res.status()).toBe(204);
  75 |   });
  76 | });
  77 | 
```