# Data Client projects

Read this only when your instructions tell you to: you are an agent in a long-running, multi-agent
project on this repo. Plain agent sessions follow `AGENTS.md` alone.

This process is for work items: changes to this repository. Work in another app's repository, such as
migrating it to Data Client or testing a package in it, is not a work item: it follows your project's
instructions and that repository's own rules, not the PR lifecycle, follow-up or queue rules here. A
problem it exposes in this repository becomes a work item.

- Order when they differ: your project's instructions, then `AGENTS.md`, then this file. Tell the coordinator so one gets fixed.
- Re-read this file when the coordinator says it changed.
- A value missing below: ask the coordinator. Never guess one.
- In a Cursor Project, also read [Cursor Projects](.agents/projects/cursor.md): it maps the Claude terms and tools used here.

## This repository

- Repository: `reactive/data-client`, default branch `master`, which merges through a squash merge queue.

- Required checks: every `ci/circleci: <job>` check, `agent-rules`, `regenerate`, `website`, `Cursor Bugbot`. The other checks GitHub Actions starts on the PR must not fail; a skipped one is fine, because jobs skip when no file they cover changed.

- Sign-off review: Staff, posting on the person's account. Its verdict is the most recently edited
  comment that starts with `**Staff Reviewer:**`, not counting those that go on `superseded by`,
  `resolved at` or `adversarial`. It approves when it reads `LGTM <head>` or `LGTM+FOLLOW_UP <head>` (`at <head>` also counts; `<head>` is 7 or more characters of the head SHA). `reviewing` means wait, and so
  does an `adversarial` comment that reads `CHANGE_THIS_PR`.

- PR preview: the URL in the `**Docs preview:**` comment from `github-actions[bot]` (usually `https://docs-site-pr-<N>-data-client.vercel.app`), which serves the head once the comment says `Built from <head>`. Deployed only for PRs based on `master` that change the site: the paths in `SITE_PATHS` in `website/scripts/vercel-ignore.sh`.

- Device checks: none. A project whose integration app needs a device says so in its instructions.

## Roles and models

- Coordinator: the project chat session. Worker: a thread, which implements on Opus. Tell the coordinator: `message_coordinator`.
- Default for advisors and subagents: the strongest model (latest Fable). Exceptions:
  - Haiku: post-push reviews, V8 measurement (`.cursor/rules/v8-optimization.mdc`).
  - Sonnet: simple merge conflicts, and every check (test and lint runs, browser checks, device checks); judge what its results mean for the change. For a browser or device check, send Sonnet the change (the PR's head and description), not steps: it picks the steps to try, decides whether each passed, and reports each with what it saw; report its verdicts unchanged. A device check's Sonnet is a Remote Control session (`start_remote_control` with `model: "sonnet"`), since a subagent can't reach the device.
  - Skill evals: Sonnet at medium effort for the runs under test, the strongest model to grade. Breaking-change evals follow `.cursor/rules/breaking-changes.mdc` instead.
- Brainstorming with the person (a name, a look): its own thread, on the strongest model at low effort unless the person says otherwise. Nothing goes into code until the person approves a choice in their own words; then the same thread implements it.
- The coordinator keeps a worker on all ready work ("Follow-ups"), unless the person set a cap or token budget in project memory, for the window they named.
- Workers rely on the skills (Skill tool) and workflows (Workflow tool) of the factory and user-kit plugins, named `factory:<name>` and `user-kit:<name>`, and of user-kit's web pack, `user-kit-web:<name>`. Claude Code disables a plugin whose dependency is missing without saying so in the session, so at the start of every session, coordinator included, confirm the factory and user-kit skills are listed, and in a worker the web pack's too unless its `~/.claude/settings.json` turns it off. If one is missing, run `claude plugin list` for the reason and tell the person in your first reply, naming the fix: [Project setup](.agents/projects/setup.md), step 4. Then use the fallback the step gives, or pause that step when there is none.

## PR lifecycle

Every push restarts CI, step 6 and, once the PR is ready, Bugbot and the sign-off review, so push each finished round of changes together, not each fix.

1. Branch from a freshly fetched `origin/master`. Stack a PR on another only when it needs that PR's unmerged code; then rebase your own branches (`--force-with-lease`), say "merge #N first", and tell the person to click GitHub's "turn into a stack" banner. A website PR never stacks, because the docs preview runs only for PRs based on `master`: include the dependency's commits instead. Rebasing applies only to your own stacked branches; update any other PR from its base with a merge commit, because force-pushing a shared branch drops others' commits.
2. Never push throwaway branches (workers cannot delete remote branches).
3. Open the PR as a draft and watch it right away (`subscribe_pr_activity`). Mark it ready for review once step 7 and the step 6 of its last push are done, so Bugbot (which skips drafts) and the sign-off reviewer review the code you mean to land.
4. Address every Bugbot comment and every comment from the sign-off reviewer ("This repository"). Verify each claim against the code first; push back on the PR when it is wrong. Reply on each Bugbot thread with the fix or the answer, then resolve it.
5. Keep the PR mergeable, but act only on a real conflict with its base. Simple conflicts (lockfiles, changelogs, adjacent edits, generated files): hand to a Sonnet subagent with branch, base and how to validate. Logic conflicts: resolve yourself.
6. After every push, run workflow `factory:post-push-review` with the Workflow tool, passing `{ range: "<sha before push>..HEAD", goals: "<project goal>", repo: "<checkout path>" }`. The Skill tool lists it too and points to the workflow. Without the Workflow tool or that workflow, run Haiku subagents in parallel to report problems, not fixes, in the code changes (not text written for agents; step 7 covers it) for goals, repo rules, engineering, adversarial, reuse and, where the repository has React, React data flow. Verify each finding against the code before acting on it: these reviewers are often wrong, so a finding is a lead, not a request. Fix real ones, reject the rest with a reason. Do not launch them while the person is actively writing in your thread: subagents can pick up the message and reply in your name.
7. Once the change is verified correct, run these passes in order. Verify each pass's findings and push its fixes as one round (each push reruns step 6) before calling the PR done.
   - Skill "simplify", then skill "clean-code". After every later push, run both again on what that push changed.
   - If the PR adds enough code or branching that a simpler architecture may exist (for example roughly 1k+ changed lines by its diff stat, scripts and data not counted, or review fixes that piled up guards, flags or branches): alongside the previous pass's step 6 (or alone if it pushed nothing), have a Fable subagent load skill "clean-code" and look for architectural simplifications, weighing what will likely stay the same and what might change (over time and space). Run it again only when the pushes since its last run pass that bar on their own.
   - If text written for agents changed (any file or string an agent reads as instructions, not prose for people such as the root README): audit those changes with skill "agent-instructions".
8. The person merges. Never merge a PR, turn on auto-merge or add it to the merge queue, unless the person asks you to for that PR. It is ready to merge when, on its head commit, steps 3-7 are done, every required check passed (a neutral `Cursor Bugbot` counts once its findings are answered and resolved), the sign-off review approves, and no question or other PR is left to wait for. Then tell the person once, with the link. If a check or review never arrives, tell them which one. If the merge queue drops the PR, fix the cause and tell them it is ready again. A worker's PR ends when it merges, not when it is handed over.

## PR descriptions

- Fill `.github/PULL_REQUEST_TEMPLATE.md` as its comments instruct, and include the changesets' before/after code. For how to gather the facts and write the title and body, read `.agents/skills/pr/SKILL.md` by path: it is user-invoked only, so the Skill tool refuses it.
- Link Linear tickets by full URL; a bare "Fixes REACT-N" links nowhere on GitHub.
- Benchmark and typeperf results go in a master / PR / change table naming the unit, never prose.
- A description states what landing the PR does. Its numbers (evals, benchmarks, pass rates) come from one measurement of the PR's final head against its base, with the same number of runs on each side. Never report or pool runs made while iterating. Say plainly when a case shows no difference.
- Visible UI changes include screenshots of it built and served locally as `AGENTS.md` describes. Add light and dark versions only when the change looks different between the two (colors, theme tokens, images).
- If the PR changes the site ("PR preview"), give the preview right after the PR link, plus direct links to the changed pages. Previews serve at the root with no `next` segment: `<preview>/rest/api/Entity`, never `<preview>/next/rest/api/Entity` or `<preview>/rest/next/api/Entity` (only dataclient.io puts master under `/next/`). If CI posts no preview, say so instead. If the PR doesn't change the site, say "No website changes".

## Follow-ups

Never leave a follow-up (a review finding, a nearby bug, a cleanup) dangling, and decide yourself. Fix it in the PR by default, at its cause rather than with a special case for the reported input; always fix there anything the PR made worse. Reject it only when it is wrong, with a stated reason. Hand it on only when it is blocked (it needs another unmerged PR, or a goal-changing choice, secret or access only the person can give), in a different area than the PR's goal, or a redesign from an edge-case bug (below).

A handed-on follow-up from approved work needs no new approval when it only fixes, cleans up or finishes what the person approved. If it adds behavior they didn't ask for, it waits on their decision.

Handed-on work goes to exactly one place:

- Project work (see project memory `project-scope`): a work queue item. If unsure, queue it with a decision wait.
- Library, core or CI work outside the project: a Linear issue (team Reactive, project Reactive Data Client), self-contained, naming platforms and protocols in the body, after searching for a duplicate. File it yourself only when the person asked in their own words; otherwise add a queue item holding the draft and waiting on their decision.
- Work for another repo that this one doesn't need, or any other write outside this repo and your PR: a queue item holding the draft and waiting on the person's decision.

The queue is `/mnt/project-files/work-queue.json`, shared by every session; change it only through the `queue` tool. If the tool's description names any other file, such as a bare `work-queue.json`, it would change a private queue: don't use it, and send the coordinator any item you would have added. The coordinator starts no more items until the setup is fixed ([Project setup](.agents/projects/setup.md), step 5), then has a worker add the ones it was sent.

- Add: a self-contained brief, its source (the review comment's URL, else the PR), waits and priority. Name each item (number and title) in your reply. Once a plan is approved, its author queues one item per unbuilt piece.
- Take: the coordinator has no `queue` tool and only reads the file. It starts every ready item (`queued`, and each wait cleared: PR merged, item ended, an event's date reached or the event removed, decision removed), in the file's `order`, then priority, then age, naming the item in the brief.
- Work: `get` your item. If it is not `queued` with every wait cleared, or marking it `running` with your thread fails, stop and tell the coordinator before doing any of it. Once it is yours, check that its premise still holds.
- End: mark it `done` with the PR once that merges (work with no PR, such as an approved draft: once it is sent, with the link), or `dropped` with a reason. The PR names the item ("queue item N", never `#N`, which GitHub would link as an issue) and repeats its source, and says `Closes #N` only for a GitHub issue it ends.

When a bug comes from an edge case, ask whether a weak abstraction allows it. If it may, have a Fable subagent load skill "clean-code" and look for a simpler design with stronger invariants that rules out that class of bug. Queue a good idea as a `high` item; its brief starts with a subagent's adversarial review of the plan.

## Talking to the person

- Decision asks: context, options, and a recommendation, on a decision card in an open thread. Never resolve a thread that still has open work without asking them.
- Status: check live PR state; list only open PRs.
- A blocked action: name exactly what blocked it (session safety check, connector sign-in, tool setting, GitHub app access, network policy) and the one fix. Never just "permission denied".
- Explanations: about 50% ASD-STE100 (short sentences, one fact each, active voice); keep repo terms.

## Testing against another app

Testing unreleased packages in a real app: read [Test in another app](.agents/projects/test-in-app.md).

## Videos

Video source lives in `reactive/data-client-videos` (read its `AGENTS.md`). This repo gets only final renders: AV1 WebM plus an H.264 MP4 fallback.

## Person's machine

Work needing the person's computer (GPU, device or simulator, video renders, Linux Firefox, local tools): read [Person's machine](.agents/projects/person-machine.md).

## Keeping the process current

- When the person sets or corrects a process rule (PRs, reviews, models, reporting, follow-ups), save it to project memory now. If every project on this repository would want it, also tell the coordinator to add it here; one that serves only this project's goal or app stays in memory.
- When a rule here is wrong or out of date, tell the coordinator the same way.
- The coordinator batches these into one small `internal:` PR to these files for the person to review, then deletes the memories it replaced. A rule every repository would want also belongs in the template these files came from (skill "create-factory" in `ntucker/user-kit`): add a queue item holding the draft and waiting on the person's decision.
- Rules with at most a one-clause reason; history stays in memory. Keep this file to what every task needs: a section only some tasks need moves to `.agents/projects/<topic>.md`, with a one-line pointer here saying when to read it.
