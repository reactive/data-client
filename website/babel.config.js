/* global require, module, __dirname */
const path = require('path');

const siteSrc = path.join(__dirname, 'src') + path.sep;

module.exports = api => ({
  presets: [require.resolve('@docusaurus/core/lib/babel/preset')],
  overrides: [
    {
      test: siteSrc,
      plugins: [require('./fixture-source.js').babelPlugin],
    },
  ],
  // SSR renders each component once, so memoizing only pays off in the client bundle
  plugins:
    api.caller(caller => caller?.name) === 'client' ?
      [
        [
          'babel-plugin-react-compiler',
          // Workspace @data-client packages resolve outside node_modules, so the
          // plugin's default filter would compile them too
          {
            sources: filename => filename.startsWith(siteSrc),
            // A function it can't compile would lose its memoization silently, so
            // it fails the production build (not `docusaurus start`). Rewrite
            // it, or start its body with 'use no memo' and a comment saying why
            panicThreshold: api.env('production') ? 'all_errors' : 'none',
          },
        ],
      ]
    : [],
});
