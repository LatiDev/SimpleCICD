const test = require('node:test');
const assert = require('node:assert');
const { add, sub } = require('../src/index.js');

test('add functions adds', (t) => {
    assert.strictEqual(add(1, 1), 2);
});

test('sub functions subs', (t) => {
    assert.strictEqual(sub(3, 2), 1);
});
