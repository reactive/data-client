# Project setup

Run once, when a new Claude project starts working on this repository. The coordinator follows these
steps; workers don't.

## 1. Learn the project

Ask the person for anything you cannot find in the project's settings:

- Goal, in one line (it becomes the post-push review `goals`).
- Scope: what is in the goal. Library, core or CI work outside it goes to Linear ("Follow-ups").
- Integration apps, if any: for each, its repository, how to install, run and test it, and which
  data-client packages it uses. Ask the person to attach any repository the project lacks.

## 2. Point every agent at `PROJECTS.md`

Give the person this text to paste in Project settings, General, "What do you want to work on?", with the repository
`PROJECTS.md` names in place of `{owner}/{repo}` and their goal in place of `{goal}`:

> Every agent working on {owner}/{repo}, at the start of its task: read `PROJECTS.md` from `master`
> (`curl -fsSL https://raw.githubusercontent.com/{owner}/{repo}/master/PROJECTS.md`, or in a checkout
> `git fetch origin master && git show FETCH_HEAD:PROJECTS.md`) and follow it. This project's
> instructions win where they differ. Project goal: {goal}.

Do not copy `PROJECTS.md` into instructions or memory: copies go stale.

## 3. Seed project memory

One file per subject, only what `PROJECTS.md` and the repo don't say:

- `project-scope`: the goal and what's in and out of scope.
- `integration-<app>`: how to install the packed packages in the app
  ([Test in another app](test-in-app.md)), run it and test it, and what "working" looks like there.
- Add a fact to project memory in the turn you learn it. Shared process rules go where
  "Keeping the process current" says; history and "why" stay in memory.

## 4. Check the plugins

Workers rely on the factory plugin, the user-kit plugin it depends on ("Roles and models"), and
user-kit's web pack. Confirm they load: the `factory:post-push-review` workflow here, and the `queue`
tool and the `user-kit-web:` skills in a worker you start (neither loads in the project chat). If
`enabledPlugins` in the worker's `~/.claude/settings.json` turns the web pack off, confirm instead that
no `user-kit-web:` skill loads; if one does, a copy under another id is still on, so ask the person to
turn that id off in the setup script too. The repository's `enabledPlugins` has no effect in cloud
workers.

If something is missing, ask the person to add these lines to the cloud environment's setup script,
without the `user-kit-web` line if that pack is turned off, since installing turns it back on. They
replace any line that adds the user-kit marketplace or installs `user-kit@user-kit` or
`work-queue@user-kit` (installing factory installs user-kit too):

```bash
claude plugin marketplace add ntucker/user-kit
claude plugin install factory@user-kit --scope user
claude plugin install user-kit-web@user-kit --scope user
```

For workers to open docs previews, the environment's network must also reach `*.vercel.app`.

## 5. Work queue

The `queue` tool reads `work-queue.json` from the current directory unless its `file` option is set,
and options come only from user settings. Ask the person to add this to the cloud environment's
setup script, replacing any block that writes `work-queue@` keys (the key is the plugin id:
`factory@user-kit` from the install above, `factory@synced` when synced from their account):

```bash
mkdir -p ~/.claude && python3 - <<'PY'
import json, os
p = os.path.expanduser('~/.claude/settings.json')
s = json.load(open(p)) if os.path.exists(p) else {}
for plugin in ('factory@user-kit', 'factory@synced'):
    q = s.setdefault('pluginConfigs', {}).setdefault(plugin, {})
    q.setdefault('options', {})['file'] = '/mnt/project-files/work-queue.json'
json.dump(s, open(p, 'w'), indent=2)
PY
```

Once a container is built fresh with it, confirm that a worker's `queue` tool description names that
file.

Ask the person whether to cap how many workers run at once. Save any worker cap or budget they set to
project memory.

## 6. Template updates

These process files came from a template that keeps improving. Create a weekly scheduled task with
this prompt:

> Compare `.agents/projects/template-version` on `master` of this project's repository with the
> template's current version, read with
> `git clone -q --depth 1 --filter=blob:none --no-checkout --branch main https://github.com/ntucker/user-kit <a new scratch folder>`
> and then `git -C <that folder> rev-parse HEAD:factory/skills/create-factory/templates`. If they
> are equal, or an open PR or queue item already carries the update, end with no message. Otherwise
> start a worker to update the process with skill "create-factory", leaving out the template's
> autoland: in this repository the person merges.

## 7. Check it

Start one small worker task. Confirm it read `PROJECTS.md` (ask it to name the post-push review step)
before giving it real work.
