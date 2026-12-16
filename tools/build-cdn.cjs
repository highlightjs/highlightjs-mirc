const fs = require('node:fs');
const path = require('node:path');
const registerMIRC = require('../mirc.js');

const root = path.resolve(__dirname, '..');
const license = fs.readFileSync(path.join(root, 'LICENSE'), 'utf8').trim();
const dist = path.join(root, 'dist');

registerMIRC({
    registerLanguage(name, grammar) {
        const output = `/*! Generated from mirc.js by tools/build-cdn.cjs.\n${license}\n*/\n`
            + `hljs.registerLanguage(${JSON.stringify(name)}, ${grammar.toString()});\n`;
        fs.mkdirSync(dist, { recursive: true });
        fs.writeFileSync(path.join(dist, 'mirc.js'), output);
    }
});
