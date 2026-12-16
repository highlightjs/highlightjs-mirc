# HIGHLIGHTJS-MIRC

highlight.js syntax definition for mIRC Scripting Language.

For more about highlight.js, see https://highlightjs.org/
For more about mIRC Scripting Language, see https://mirc.com/

## Usage

### Static website

Copy `dist/mirc.js` from this repository and load it after the Highlight.js 11 browser bundle. The script registers `mirc` (also available as `mrc`) automatically.

```html
<script src="/path/to/highlight.min.js"></script>
<script src="/path/to/highlightjs-mirc/dist/mirc.js"></script>
<script>hljs.highlightAll();</script>
```

Mark code blocks with `class="language-mirc"`.

### CommonJS

When using a local copy of this repository with Node.js or a bundler, load the root `mirc.js` and call its registration function.

```javascript
const hljs = require('highlight.js');
const registerMIRC = require('./highlightjs-mirc/mirc.js');
registerMIRC(hljs);
```

## Development

After editing the root `mirc.js`, regenerate the browser bundle and run the registration test:

```sh
node tools/build-cdn.cjs
node --test test/cdn.test.cjs
```

## Attributions
https://github.com/highlightjs/highlightjs-solidity
