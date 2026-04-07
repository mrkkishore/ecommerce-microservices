const { Given, After } = require('@cucumber/cucumber');
const assert = require('assert');

/**
 * Creates a user and stores its ID in this.context.userId.
 * Used by user-specific scenarios and as a precondition for order tests.
 */
Given('a user exists with username {string} and email {string}', async function (username, email) {
  const res = await this.post('/api/users', {
    username,
    email: `${Date.now()}_${email}`,   // make email unique per run
    password: 'pass123',
  });
  assert.ok(
    res.status === 201,
    `Failed to create user: ${res.status} ${JSON.stringify(res.data)}`
  );
  this.context.userId = res.data.id;
});

/**
 * Clean up any user created during the scenario.
 */
After({ tags: '@cleanup-user' }, async function () {
  if (this.context.userId) {
    await this.delete(`/api/users/${this.context.userId}`);
  }
});
