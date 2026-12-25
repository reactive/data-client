# Cursor Projects

`PROJECTS.md` and [Project setup](setup.md) name Claude's terms and tools. In a Cursor Project, use
these instead. With no equivalent, pause that step and tell the coordinator.

| In `PROJECTS.md` | Cursor Project |
| --- | --- |
| Coordinator, worker | coordinator agent, delegated agent |
| `message_coordinator` | report back in your hand-off |
| Project memory | project shared files |
| `subscribe_pr_activity` | coordinator PR subscription (unverified) |
| Fable, Sonnet, Haiku | strongest, mid-tier and fastest model offered |
| Skill `factory:<name>`, `user-kit:<name>` | `/<name>`, no plugin prefix |
| Skill "simplify" | the same review by hand |
| Workflow tool | the fallback the step gives, as subagents |
| Decision card | ask in your hand-off, with options and a recommendation |
| `queue` tool | hand the item to the coordinator, who keeps the list in the shared files and marks each item running before starting a worker, then done or dropped from its report |
| `start_remote_control` | ask the coordinator for a local agent |

Setup: save the text of step 2 in the project's shared files, and put it in every worker brief too,
because whether Cursor agents read the shared files is unverified. Instead of step 4, confirm a
user-kit skill loads, and if none does, ask the person to install user-kit for Cursor. Instead of
step 5, keep the queue as the table says. Skip step 6.
