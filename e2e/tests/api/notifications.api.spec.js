// @ts-check
const { test, expect } = require('@playwright/test');

const BASE = 'http://localhost:8080/api/notifications';

let createdId;

test.describe('Notifications API', () => {

  test('GET /api/notifications — returns 200 and an array', async ({ request }) => {
    const res = await request.get(BASE);
    expect(res.status()).toBe(200);
    expect(Array.isArray(await res.json())).toBeTruthy();
  });

  test('POST /api/notifications — sends an EMAIL notification', async ({ request }) => {
    const res = await request.post(BASE, {
      data: { userId: 1, message: 'Hello from Playwright', type: 'EMAIL', subject: 'Test Subject' },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.id).toBeDefined();
    expect(body.type).toBe('EMAIL');
    expect(body.status).toBe('SENT');
    expect(body.message).toBe('Hello from Playwright');
    expect(body.subject).toBe('Test Subject');
    expect(body.sentAt).toBeDefined();
    createdId = body.id;
  });

  test('POST /api/notifications — sends an SMS notification', async ({ request }) => {
    const res = await request.post(BASE, {
      data: { userId: 1, message: 'SMS from Playwright', type: 'SMS' },
    });
    expect(res.status()).toBe(201);
    expect((await res.json()).type).toBe('SMS');
  });

  test('POST /api/notifications — sends an IN_APP notification', async ({ request }) => {
    const res = await request.post(BASE, {
      data: { userId: 1, message: 'In-app from Playwright', type: 'IN_APP' },
    });
    expect(res.status()).toBe(201);
    expect((await res.json()).type).toBe('IN_APP');
  });

  test('GET /api/notifications/:id — returns the created notification', async ({ request }) => {
    test.skip(!createdId, 'Depends on POST test');
    const res = await request.get(`${BASE}/${createdId}`);
    expect(res.status()).toBe(200);
    expect((await res.json()).id).toBe(createdId);
  });

  test('POST /api/notifications — invalid type returns 400', async ({ request }) => {
    const res = await request.post(BASE, {
      data: { userId: 1, message: 'Bad type', type: 'CARRIER_PIGEON' },
    });
    expect(res.status()).toBe(400);
  });

  test('POST /api/notifications — missing message returns 400', async ({ request }) => {
    const res = await request.post(BASE, { data: { userId: 1, type: 'EMAIL' } });
    expect(res.status()).toBe(400);
  });

  test('GET /api/notifications/99999 — not found returns 404', async ({ request }) => {
    const res = await request.get(`${BASE}/99999`);
    expect(res.status()).toBe(404);
  });

  test('DELETE /api/notifications/:id — deletes the notification', async ({ request }) => {
    test.skip(!createdId, 'Depends on POST test');
    const res = await request.delete(`${BASE}/${createdId}`);
    expect(res.status()).toBe(204);
  });
});
