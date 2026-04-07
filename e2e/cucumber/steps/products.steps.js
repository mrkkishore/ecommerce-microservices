const { Given } = require('@cucumber/cucumber');
const assert = require('assert');

/**
 * Creates a product and stores its ID in this.context.productId.
 */
Given('a product exists with name {string} and price {float}', async function (name, price) {
  const res = await this.post('/api/products', {
    name,
    price,
    stock: 100,
  });
  assert.ok(
    res.status === 201,
    `Failed to create product: ${res.status} ${JSON.stringify(res.data)}`
  );
  this.context.productId = res.data.id;
});
