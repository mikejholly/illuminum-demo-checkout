const { test } = require('node:test');
const assert = require('node:assert/strict');
const { orderTotal } = require('./order.js');

test('standard shipping adds six dollars', () => {
  assert.equal(orderTotal(48), 54);
});
