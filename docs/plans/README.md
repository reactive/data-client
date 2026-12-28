# Approved plans

A plan in this folder is approved: the person approves a plan by merging it here. Each piece of
work a plan breaks down into has a heading such as `### Piece K: <title>`. Piece ids are letters,
digits and dashes.

A PR that builds a piece says so in a `Plan piece: <plan>/<piece>` line (`<plan>` is a file name
here without `.md`), and explains any difference from the plan in a `Plan deviations:` line. The
piece is approval to build it; the person still merges the PR.

The repository's older [`plans/`](../../plans/) folder is not this one: it holds design notes and
release checklists, and a plan there approves nothing.
