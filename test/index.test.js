const test = require('node:test');
const assert = require('node:assert');
const { add } = require('../src/index.js');

test('add functions adds', (t) => {
    assert.strictEqual(add(1, 1), 2);
});
