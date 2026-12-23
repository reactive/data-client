// The plugin directory's manifests are written by plugin-dir.mjs, and
// marketplace.test.mjs checks they match it. This checks what they point at
// still installs:
// node --test '.claude-plugin/*.test.mjs'
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

import { root } from './plugin-dir.mjs';

const pluginRoot = path.join(root, '.agents/skills');
const read = file => fs.readFileSync(path.join(pluginRoot, file), 'utf8');
const manifest = JSON.parse(read('.cursor-plugin/plugin.json'));

test('plugin skills are directories inside the plugin, named by SKILL.md', () => {
  for (const skill of manifest.skills) {
    assert.equal(skill.includes('..'), false, skill);
    const name = /^name:\s*(\S+)/m.exec(read(`${skill}/SKILL.md`))[1];
    assert.equal(name, path.basename(skill));
  }
  // the router reads the setup skill by relative path
  assert.match(
    read('data-client/SKILL.md'),
    /\.\.\/data-client-setup\/SKILL\.md/,
  );
});

// Setup skills work like Claude Code's "name-only" skillOverrides state in
// every host: agents see little more than the name and can still run the
// skill when asked by name. disable-model-invocation would hide them from the
// agent in Claude Code (whose Skill tool then refuses them) and Cursor, while
// Codex ignores it and lists only names anyway.
test('setup skills stay visible to the agent, with a one-line description', () => {
  const setupSkills = [
    'data-client-setup',
    ...JSON.parse(read('data-client-setup/references.json')).skills,
  ];
  for (const skill of setupSkills) {
    const md = read(`${skill}/SKILL.md`);
    assert.doesNotMatch(md, /^disable-model-invocation:/m, skill);
    const description = /^description:\s*(.*)$/m.exec(md)[1];
    assert.ok(description.length <= 100, `${skill}: keep description short`);
  }
});

test('logo stays inside the plugin directory', () => {
  const { icon } = JSON.parse(read('.claude-plugin/plugin.json'));
  for (const file of [manifest.logo, icon]) {
    assert.equal(file.includes('..'), false, file);
    assert.ok(fs.existsSync(path.join(pluginRoot, file)), file);
  }
});

test('README is long enough for the Claude directory listing', () => {
  // the directory shows it as the description and blocks under 40 words,
  // not counting code blocks
  const prose = read('README.md').replace(/```[\s\S]*?```/g, '');
  assert.ok(prose.split(/\s+/).filter(Boolean).length >= 40);
});
