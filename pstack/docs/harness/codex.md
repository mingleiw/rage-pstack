# pstack in Codex

pstack skills use Cursor names. In Codex, read this file once per session, then map each Cursor name in a skill with the tables below. `<pstack>` means the folder that holds `skills/` and `docs/`. If a Cursor field has no row, drop it and say so. Never pass a field or value the tool schema rejects.

Codex installs pstack from the same marketplace as Claude Code and lists each skill as `<plugin>:<name>`, such as `pstack:poteto-mode` or `rage-pstack:poteto-mode`.

## Tools

| Cursor | Codex |
| --- | --- |
| `Task` | `spawn_agent` with a `task_name` and a `message` that holds the whole brief. Collect results with `wait_agent`. |
| `AskQuestion` | `request_user_input_async` when the session offers it. In `codex exec` it is absent, so ask in plain text. |
| Open a todolist, or copy steps into the todolist tool | Use the plan tool if the session offers one. Otherwise keep the list in your reply and update it at each phase. |
| Run another pstack skill (`/name` or "the **name** skill") | Read `<pstack>/skills/<name>/SKILL.md` and follow it. When you tell the user to run it, tell them to ask for the `<plugin>:<name>` skill. |
| `Grep`, `Glob` | `rg` and `rg --files` through the shell. |

## Subagent fields

| Cursor | Codex |
| --- | --- |
| `subagent_type: generalPurpose` | Omit the agent type. `spawn_agent` uses the default agent. |
| `poteto-agent`, `comment-sicko` | Codex does not load pstack's agent files. Start the `message` with `Read <pstack>/agents/poteto-agent.md and follow it.` (or `comment-sicko.md`), then the brief. |
| The `model:` line in `poteto-agent`'s file | It holds a Cursor slug. Map it with the Models table and pass the result as `model` and `reasoning_effort`, or omit both. |
| `readonly: true` | The brief says "do not edit files". Check `git status` afterward. |
| `readonly: false` | Omit. |
| `environment: "cloud"` | Tell the worker to create its own `git worktree` and name the branch or commit it checks out. |
| `environment: "local"` | Omit. |
| `cloud_base_branch: <b>` | Tell the worker to check out `<b>` first. |
| `run_in_background: true` | Omit. `spawn_agent` returns at once. Call `wait_agent` to collect results before you aggregate them. |
| `resume` | `followup_task` to the same agent when it is still live. Otherwise spawn a new agent and paste the earlier result into its brief. |
| `file_attachments` | List the paths in the brief. |

## Models

| Cursor | Codex |
| --- | --- |
| `claude-<family>-<version>-<effort>[-fast]`, `grok-*`, `gpt-*`, `gemini-*`, or any other slug | Call `list_agent_models`. Pass a model only when it lists a match. Otherwise omit `model` so the agent runs on the session model, and say so. Pass the slug's effort as `reasoning_effort` when the list supports it. |
| `auto` or `inherit-parent` | Omit `model` and `reasoning_effort`. |
| The `pstack-models.mdc` rule, `~/.cursor/rules/pstack-models.mdc` | `~/.codex/pstack-models.md`. Codex does not load it on its own, so read it when a step needs a role's model. If the file or the role's line is missing, use the skill's default. |
| A role value `<model> <effort>` | `model: "<model>"` and `reasoning_effort: "<effort>"`. |

## setup-pstack

Follow its steps with these changes:

- Detect. The detected models are the ones `list_agent_models` returns, each with an effort it supports. Write each as `<model> <effort>`.
- Defaults. A default slug with no detected match is `inherit-parent`.
- Write. Write `~/.codex/pstack-models.md` with no frontmatter, then the comment lines, the `# budget` line, and one line per role. Overwrite the whole file. Never put the role lines in `AGENTS.md`.

## Paths

| Cursor | Codex |
| --- | --- |
| `.cursor/skills/`, `~/.cursor/skills/` | `.agents/skills/`, `~/.codex/skills/` |
| `~/.cursor/plugins/`, `.cursor-plugin/plugin.json` | `~/.codex/plugins/`, `.codex-plugin/plugin.json`. Codex also reads `.claude-plugin/plugin.json`, which is what this plugin ships. |
| `.cursor/rules/*.mdc`, always-applied rules | `AGENTS.md` in the repository, or `~/.codex/AGENTS.md` for every project. Codex never reads `.mdc` files. |
| `https://github.com/cursor/plugins/blob/main/pstack/<path>` | `<pstack>/<path>` when that file exists. Read the local copy and never fetch it. Give the user the URL when they need a link. |
| Transcripts in `~/.cursor/projects/<slug>/agent-transcripts/` | Codex saves each session as a `rollout-*.jsonl` file under `~/.codex/sessions/`. Find recent ones with `ls -t`, and read only sessions whose working directory is this workspace. |

## Cursor-only features

Codex has no Cursor Automations, Bugbot, Cursor cloud agents, or built-in PR tool. When a step needs one, put one line in your reply, `Skipped in Codex: <step>. <reason>.`, then go on to the next step. Do not stop, ask, or retry. When a later step needs what the skipped step made, such as a URL or a key, leave a placeholder and name it in the line.

| Cursor | Codex |
| --- | --- |
| Cursor Automations: routines, `update_state` routine calls, `api2.cursor.sh/automations` webhooks, routine wakes, and `SendToUser` secret requests | Skip with the line. |
| Bugbot | Bugbot comments on a GitHub PR are ordinary review threads, so triage them with the forge command that the step gives. Skip a step that starts, waits for, or configures Bugbot when the PR has no Bugbot check or comment. |
| Cursor cloud agents | `environment: "cloud"` maps to a worktree, as in Subagent fields. Skip a step that needs the cloud agent itself. |
| A built-in PR tool | Use the forge command that the step gives, such as `gh pr create`. That is not a skip, so write no line. |
