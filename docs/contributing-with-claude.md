# Contributing with Claude

Agents in a Claude project on claude.ai can take a change to `reactive/data-client` from idea to a
pull request that is ready to merge. For example, you write "Warn when `useSuspense` gets a null
endpoint" in the project chat. A worker thread opens a pull request, reviews it after every push,
answers the reviewers, and tells you when it is ready. You merge it. The agents follow
[`PROJECTS.md`](../PROJECTS.md).

## Before you start

- Connect your GitHub account to Claude: [Connect GitHub](https://claude.ai/connect-github).
- Install the [Claude GitHub App](https://github.com/apps/claude/installations/select_target) on
  the repository you will push to. If you contribute through a fork, install it on your fork.

## Set up the project

You do this once per project.

1. On claude.ai, open Code, then Projects, then New project. Under Context, add `reactive/data-client`
   (or your fork).

   ![The New project dialog with a repository added under Context](https://github.com/ntucker/user-kit/blob/main/factory/docs/images/new-project.png?raw=true)

2. In the project, open the settings (the gear at the top of the chat), then Environment. Choose a
   cloud environment, then select Edit.

   ![Project settings, Environment, with a cloud environment chosen](https://github.com/ntucker/user-kit/blob/main/factory/docs/images/environment.png?raw=true)

3. Open Setup script and add these lines:

   ![The Edit cloud environment dialog with its Setup script entry](https://github.com/ntucker/user-kit/blob/main/factory/docs/images/edit-environment.png?raw=true)

   ```bash
   claude plugin marketplace add ntucker/user-kit
   claude plugin install factory@user-kit --scope user
   claude plugin install user-kit-web@user-kit --scope user
   ```

   They install the [factory plugin](https://github.com/ntucker/user-kit/tree/main/factory), which
   the agents use, the user-kit plugin it depends on, and user-kit's web pack (React and Reactive
   Data Client skills). If this project doesn't use the web pack, leave out its line and
   [turn the pack off](https://github.com/ntucker/user-kit#turn-a-pack-off-in-a-claude-projects-cloud-threads)
   in the same script. Every project that uses this cloud environment gets the same plugins.
4. Send this in the project chat:

   ```prompt
   Set up this project: read .agents/projects/setup.md from master in reactive/data-client and follow it.
   ```

5. Answer the coordinator's questions about the project's goal and scope. The coordinator is the
   Claude that answers in the project chat.
6. Paste the text the coordinator gives you into the settings, under General, "What do you want to
   work on?". Add the block it gives you to the setup script.

## Work in the project

- Ask for a change in the project chat. The coordinator starts a worker thread for it. It also
  starts a worker on every ready item in the project's work queue, where workers record follow-up
  work. To limit how many workers run or how many tokens they spend, tell the coordinator.
- Answer the decision cards that workers post in their threads. They ask when a choice changes what
  you asked for, or needs access only you can give.
- Merge the pull requests. A worker tells you when every check `PROJECTS.md` requires and the
  sign-off review have passed. Agents don't merge unless you ask for it on that pull request. If your
  GitHub account cannot merge on the repository, a maintainer merges it.
