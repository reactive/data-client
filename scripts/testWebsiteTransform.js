/* global module, require, __filename */
// Runs React Compiler over the website's source before the usual transform, as
// the site's client bundle does, so its tests run the code readers get.
// website/babel.config.js itself needs website dependencies, which CircleCI
// doesn't install for these tests.
const { createTransformer } = require('babel-jest').default;
const { createHash } = require('crypto');
const fs = require('fs');

// The compiler skips most components on Babel 8, and Docusaurus is on 7
const babel7 = require('babel-7');

const compiler = require.resolve('babel-plugin-react-compiler');
const babelJest = createTransformer({
  rootMode: 'upward',
  caller: { target: 'node', hasJsxRuntime: true, noHotReload: true },
});
const compilerKey = [
  fs.readFileSync(__filename),
  require('babel-plugin-react-compiler/package.json').version,
  babel7.version,
];

module.exports = {
  getCacheKey(source, filename, options) {
    const hash = createHash('sha1');
    for (const part of [
      ...compilerKey,
      babelJest.getCacheKey(source, filename, options),
    ])
      hash.update(part).update('\0');
    return hash.digest('hex');
  },
  process(source, filename, options) {
    const { code } = babel7.transformSync(source, {
      filename,
      babelrc: false,
      configFile: false,
      parserOpts: {
        plugins: [
          ...(/\.tsx?$/.test(filename) ? ['typescript'] : []),
          // in .ts files, `<T>x` is a type assertion
          ...(filename.endsWith('.ts') ? [] : ['jsx']),
        ],
      },
      plugins: [compiler],
      // read back by the next pass, so stack traces show the original lines
      sourceMaps: 'inline',
    });
    return babelJest.process(code, filename, options);
  },
};
