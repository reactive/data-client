/* global module, require, __filename */
// Runs React Compiler over the website's source before the usual transform, as
// the site's client bundle does (website/babel.config.js), so its tests run
// the code readers get. Test files skip it, and keep jest.mock() hoisting.
const babel = require('@babel/core');
const { createHash } = require('crypto');
const fs = require('fs');

// The compiler skips most components on Babel 8, and Docusaurus is on 7
const babel7 = require('babel-7');

const compiler = require.resolve('babel-plugin-react-compiler');
const setupKey = [
  fs.readFileSync(__filename),
  fs.readFileSync(require.resolve('../babel.config.js')),
  require('babel-plugin-react-compiler/package.json').version,
  babel7.version,
  babel.version,
];

module.exports = {
  getCacheKey(source, filename, { configString }) {
    const hash = createHash('sha1');
    for (const part of [...setupKey, configString, filename, source])
      hash.update(part).update('\0');
    return hash.digest('hex');
  },
  process(source, filename) {
    const compiled = babel7.transformSync(source, {
      filename,
      babelrc: false,
      configFile: false,
      parserOpts: {
        plugins:
          /\.tsx?$/.test(filename) ?
            filename.endsWith('x') ?
              ['typescript', 'jsx']
            : ['typescript']
          : ['jsx'],
      },
      plugins: [compiler],
      sourceMaps: true,
    });
    const { code, map } = babel.transformSync(compiled.code, {
      filename,
      rootMode: 'upward',
      caller: {
        name: 'jest',
        target: 'node',
        hasJsxRuntime: true,
        noHotReload: true,
        supportsStaticESM: false,
        supportsDynamicImport: false,
      },
      inputSourceMap: compiled.map,
      sourceMaps: true,
    });
    return { code, map };
  },
};
