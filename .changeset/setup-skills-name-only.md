---
'@data-client/core': patch
---

Your coding agent can now run the `data-client-setup` skill when you ask for it by name

Before, the setup skills were marked user-invoked only: Claude Code's agent refused to run them when asked, and Cursor's never saw them. The setup skills now list to the agent by name with a one-line description, like Claude Code's `name-only` skill state, so the agent can run them when you name them. Codex already listed them this way.
