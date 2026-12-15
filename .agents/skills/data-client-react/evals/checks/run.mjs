#!/usr/bin/env node
// Runs an eval's behavior check against an agent's finished app.
// Usage: node run.mjs <eval name> <app dir>
// Prints one line per check (PASS/FAIL/INCONCLUSIVE) and exits 1 if any failed.
// Needs this repo's dev dependencies (esbuild, jsdom) and the app's own node_modules.
import * as esbuild from 'esbuild';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const [name, appArg] = process.argv.slice(2);
if (!name || !appArg)
  throw new Error('usage: node run.mjs <eval name> <app dir>');
const app = path.resolve(appArg);
const parts = ['server', 'client']
  .map(part => ({ part, source: path.join(here, `${name}.${part}.tsx`) }))
  .filter(({ source }) => fs.existsSync(source));
if (!parts.length) throw new Error(`no check named ${name} in ${here}`);
// inside the app, so react and @data-client resolve to the app's own copies; one per run, so
// runs in parallel don't share it
const work = fs.mkdtempSync(path.join(app, '.eval-check-'));

let failed = false;
try {
  for (const { part, source } of parts) {
    const entry = path.join(work, `${part}.tsx`);
    fs.copyFileSync(source, entry);
    const out = path.join(work, `${part}.mjs`);
    try {
      await esbuild.build({
        entryPoints: [entry],
        outfile: out,
        bundle: true,
        platform: 'node',
        format: 'esm',
        jsx: 'automatic',
        // react-dom/server is CommonJS and requires node builtins
        banner: {
          js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);",
        },
        alias: { '@': path.join(app, 'src') },
        logLevel: 'silent',
      });
      process.stdout.write(
        execFileSync(
          process.execPath,
          [path.join(here, 'host.mjs'), part, out],
          {
            encoding: 'utf8',
            timeout: 120_000,
          },
        ),
      );
    } catch (error) {
      process.stdout.write(error.stdout ?? '');
      // the host prints a FAIL line for every failure it sees; anything else broke the check
      if (!/^FAIL /m.test(error.stdout ?? '')) {
        process.stdout.write(
          `FAIL ${part} check crashed: ${error.stderr || error.message}\n`,
        );
      }
      failed = true;
    }
  }
} finally {
  fs.rmSync(work, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
