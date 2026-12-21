const { test } = require('node:test');
const assert = require('node:assert/strict');
const { quote } = require('./order.js');

for (const [method, total] of [['standard', 54], ['express', 62], ['pickup', 48]]) {
  test(method + ' adds its fee once', () => {
    assert.equal(quote(48, method).total, total);
    assert.equal(quote(30, method).total, total - 18);
  });
}

test('changing methods never carries over an earlier fee', () => {
  assert.deepEqual(['express', 'pickup', 'standard'].map(m => quote(48, m).total), [62, 48, 54]);
});

test('unknown delivery methods cannot silently become free pickup', () => {
  assert.throws(() => quote(48, 'unknown'), RangeError);
});
