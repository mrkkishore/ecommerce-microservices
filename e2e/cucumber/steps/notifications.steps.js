const { Given } = require('@cucumber/cucumber');
const assert = require('assert');

/**
 * Creates a notification and stores its ID in this.context.notificationId.
 */
Given(
  'a notification exists for userId {int} with message {string} and type {string}',
  async function (userId, message, type) {
    const res = await this.post('/api/notifications', {
      userId,
      message,
      type,
    });
    assert.ok(
      res.status === 201,
      `Failed to create notification: ${res.status} ${JSON.stringify(res.data)}`
    );
    this.context.notificationId = res.data.id;
  }
);
