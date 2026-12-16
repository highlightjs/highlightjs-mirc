const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const registerMIRC = require('../mirc.js');

test('the browser script registers the original mIRC grammar on load', () => {
    const legacy = [];
    registerMIRC({ registerLanguage: (...args) => legacy.push(args) });

    const registered = [];
    const globals = { hljs: { registerLanguage: (...args) => registered.push(args) } };
    const script = fs.readFileSync(path.join(__dirname, '../dist/mirc.js'), 'utf8');
    vm.runInNewContext(script, globals);

    assert.equal(registered.length, 1);
    assert.equal(registered[0][0], 'mirc');
    assert.equal(registered[0][0], legacy[0][0]);
    assert.equal(registered[0][1].toString(), legacy[0][1].toString());
    assert.deepEqual(Object.keys(globals), ['hljs']);
});
