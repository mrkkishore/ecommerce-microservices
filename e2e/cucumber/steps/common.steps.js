const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

// ─── Background ──────────────────────────────────────────────────────────────

Given('the API gateway is running on {string}', function (url) {
  // World already sets baseURL; this step is documentary
  assert.ok(url.startsWith('http'), `Expected a valid URL, got: ${url}`);
});

// ─── Generic HTTP steps ───────────────────────────────────────────────────────

When('I GET {string}', async function (path) {
  const resolved = resolvePath(path, this.context);
  await this.get(resolved);
});

When('I DELETE {string}', async function (path) {
  const resolved = resolvePath(path, this.context);
  await this.delete(resolved);
});

When('I POST {string}', async function (path) {
  const resolved = resolvePath(path, this.context);
  await this.post(resolved, {});
});

When('I POST {string} with body:', async function (path, dataTable) {
  const resolved = resolvePath(path, this.context);
  const body = dataTable.rowsHash();
  // Coerce numeric strings to numbers
  for (const key of Object.keys(body)) {
    if (!isNaN(body[key]) && body[key] !== '') {
      body[key] = Number(body[key]);
    }
  }
  await this.post(resolved, body);
});

When('I PATCH {string} with status {string}', async function (path, status) {
  const resolved = resolvePath(path, this.context);
  await this.patch(`${resolved}?status=${status}`);
});

// ─── Assertions ───────────────────────────────────────────────────────────────

Then('the response status should be {int}', function (expectedStatus) {
  assert.strictEqual(
    this.response.status,
    expectedStatus,
    `Expected status ${expectedStatus} but got ${this.response.status}. Body: ${JSON.stringify(this.response.data)}`
  );
});

Then('the response body should be an array', function () {
  assert.ok(
    Array.isArray(this.response.data),
    `Expected array but got: ${JSON.stringify(this.response.data)}`
  );
});

Then('the response body should contain field {string}', function (field) {
  assert.ok(
    this.response.data[field] !== undefined,
    `Expected field "${field}" in response: ${JSON.stringify(this.response.data)}`
  );
});

Then('the response body should contain field {string} with value {string}', function (field, value) {
  assert.strictEqual(
    String(this.response.data[field]),
    value,
    `Expected ${field}="${value}" but got "${this.response.data[field]}"`
  );
});

Then('the response body should not contain field {string}', function (field) {
  assert.strictEqual(
    this.response.data[field],
    undefined,
    `Field "${field}" should not be present in response`
  );
});

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Replace {userId}, {productId}, {orderId}, {paymentId}, {notificationId}
 * placeholders in a path with values stored in this.context.
 */
function resolvePath(path, context) {
  return path
    .replace('{userId}',         context.userId         || 'MISSING_userId')
    .replace('{productId}',      context.productId      || 'MISSING_productId')
    .replace('{orderId}',        context.orderId        || 'MISSING_orderId')
    .replace('{paymentId}',      context.paymentId      || 'MISSING_paymentId')
    .replace('{notificationId}', context.notificationId || 'MISSING_notificationId');
}
