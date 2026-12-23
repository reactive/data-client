---
'@data-client/core': patch
---

Your coding agent can now run the `data-client-setup` skill when you ask for it by name

Before, asking an agent to "use data-client-setup" in Claude Code or Cursor got a refusal: the skill was marked user-invoked only, so the agent never saw it. The setup skills now list to the agent by name with a one-line description, like Claude Code's `name-only` skill state, so the agent can run them when you name them. Codex already listed them this way.
