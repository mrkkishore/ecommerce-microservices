const { Given, When } = require('@cucumber/cucumber');
const assert = require('assert');

/**
 * Creates a payment and stores its ID in this.context.paymentId.
 */
Given(
  'a payment exists for orderId {int} userId {int} amount {float} method {string}',
  async function (orderId, userId, amount, method) {
    const res = await this.post('/api/payments', {
      orderId,
      userId,
      amount,
      paymentMethod: method,
    });
    assert.ok(
      res.status === 201,
      `Failed to create payment: ${res.status} ${JSON.stringify(res.data)}`
    );
    this.context.paymentId = res.data.id;
  }
);

/**
 * Processes the payment already in context (sets it to COMPLETED).
 */
Given('the payment has been processed', async function () {
  assert.ok(this.context.paymentId, 'paymentId not in context');
  const res = await this.post(`/api/payments/${this.context.paymentId}/process`);
  assert.ok(
    res.status === 200,
    `Failed to process payment: ${res.status} ${JSON.stringify(res.data)}`
  );
});

/**
 * POST to a payment sub-action (/process or /fail) using paymentId from context.
 */
When('I POST {string} with paymentId sub-action', async function (path) {
  const resolved = path.replace('{paymentId}', this.context.paymentId || 'MISSING');
  await this.post(resolved);
});
