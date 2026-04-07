// @ts-check
const { test, expect } = require('@playwright/test');

const BASE = 'http://localhost:8080/api/users';

let createdUserId;

test.describe('Users API', () => {

  test('GET /api/users — returns 200 and an array', async ({ request }) => {
    const res = await request.get(BASE);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBeTruthy();
  });

  test('POST /api/users — creates a new user', async ({ request }) => {
    const res = await request.post(BASE, {
      data: {
        username: 'playwright_user',
        email:    `pw_${Date.now()}@test.com`,
        password: 'secret123',
      },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.id).toBeDefined();
    expect(body.username).toBe('playwright_user');
    expect(body.email).toContain('@test.com');
    expect(body.password).toBeUndefined();  // password must not be returned
    createdUserId = body.id;
  });

  test('GET /api/users/:id — returns the created user', async ({ request }) => {
    test.skip(!createdUserId, 'Depends on POST test');
    const res = await request.get(`${BASE}/${createdUserId}`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe(createdUserId);
    expect(body.username).toBe('playwright_user');
  });

  test('POST /api/users — duplicate email returns 400', async ({ request }) => {
    const email = `dup_${Date.now()}@test.com`;
    await request.post(BASE, { data: { username: 'u1', email, password: 'pass123' } });
    const res = await request.post(BASE, { data: { username: 'u2', email, password: 'pass123' } });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.message).toContain('Email already in use');
  });

  test('POST /api/users — missing required fields returns 400', async ({ request }) => {
    const res = await request.post(BASE, { data: { username: 'no_email' } });
    expect(res.status()).toBe(400);
  });

  test('GET /api/users/99999 — not found returns 404', async ({ request }) => {
    const res = await request.get(`${BASE}/99999`);
    expect(res.status()).toBe(404);
    const body = await res.json();
    expect(body.message).toContain('not found');
  });

  test('DELETE /api/users/:id — deletes the created user', async ({ request }) => {
    test.skip(!createdUserId, 'Depends on POST test');
    const res = await request.delete(`${BASE}/${createdUserId}`);
    expect(res.status()).toBe(204);
  });

  test('DELETE /api/users/99999 — not found returns 404', async ({ request }) => {
    const res = await request.delete(`${BASE}/99999`);
    expect(res.status()).toBe(404);
  });
});
