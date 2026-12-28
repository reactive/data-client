import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { docusaurusRequire } = require('./fixture-source.js');
const babel = docusaurusRequire('@babel/core');

const website = path.dirname(fileURLToPath(import.meta.url));

// The compiler can't handle a ref written during render
const uncompilable = (directive = '') => `
  import { useRef } from 'react';
  export function useLatest(value) {
    ${directive}
    const ref = useRef(value);
    ref.current = value;
    return ref;
  }`;

const compile = ({
  src = uncompilable(),
  env = 'production',
  caller = 'client',
  file = 'src/latest.js',
}) =>
  babel.transformSync(src, {
    filename: path.join(website, file),
    configFile: path.join(website, 'babel.config.js'),
    babelrc: false,
    envName: env,
    caller: { name: caller },
  });

describe('React Compiler gate', () => {
  it('fails the production client build on a function it skips', () => {
    assert.throws(() => compile({}), /Cannot access refs during render/);
  });

  for (const [name, options] of Object.entries({
    "a function opted out with 'use no memo'": {
      src: uncompilable(`'use no memo';`),
    },
    'the development build': { env: 'development' },
    'the server build': { caller: 'server' },
    'a workspace package': { file: '../packages/react/src/latest.js' },
  }))
    it(`passes ${name}`, () => {
      assert.doesNotThrow(() => compile(options));
    });
});
