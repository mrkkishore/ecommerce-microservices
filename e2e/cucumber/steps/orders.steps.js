const { Given, When } = require('@cucumber/cucumber');
const assert = require('assert');

/**
 * Creates an order using the userId and productId already stored in context.
 */
Given('an order exists for the current user and product with quantity {int}', async function (quantity) {
  assert.ok(this.context.userId,    'userId not in context — add "a user exists" step first');
  assert.ok(this.context.productId, 'productId not in context — add "a product exists" step first');

  const res = await this.post('/api/orders', {
    userId:    this.context.userId,
    productId: this.context.productId,
    quantity,
  });
  assert.ok(
    res.status === 201,
    `Failed to create order: ${res.status} ${JSON.stringify(res.data)}`
  );
  this.context.orderId = res.data.id;
});

/**
 * POST /api/orders using userId + productId from context.
 */
When('I POST {string} with userId and productId and quantity {int}', async function (path, quantity) {
  assert.ok(this.context.userId,    'userId not in context');
  assert.ok(this.context.productId, 'productId not in context');

  await this.post(path, {
    userId:    this.context.userId,
    productId: this.context.productId,
    quantity,
  });
});
