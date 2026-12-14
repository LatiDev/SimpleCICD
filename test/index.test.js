const test = require('node:test');
const assert = require('node:assert');
const { main } = require('../src/index.js');

test('main prints a greeting', (t) => {
    const log = t.mock.method(console, 'log', () => {});
    main();
    assert.strictEqual(log.mock.callCount(), 1);
    assert.strictEqual(log.mock.calls[0].arguments[0], 'Hello !');
});
