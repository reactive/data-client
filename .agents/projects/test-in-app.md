# Test in another app

Integration projects test unreleased packages in a real app.

1. Run `yarn build:types`, because packing builds only the JavaScript.
2. Pack every package, as `scripts/check-package-exports.mjs` does:

   ```bash
   yarn workspaces foreach --all --no-private --parallel --topological pack --out /tmp/pkgs/%s.tgz
   ```

   `--topological` builds bundled dependencies first, and packages with skills ship them on `prepack`.
3. In the app, add `file:` dependencies and npm `overrides` for each package it needs plus its
   data-client dependencies (e.g. normalizr, core, use-enhanced-reducer, endpoint, rest, react).
4. Tell any agent working in that app not to reinstall them.
