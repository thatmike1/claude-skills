# claude-skills

[![CI](https://github.com/thatmike1/claude-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/thatmike1/claude-skills/actions/workflows/ci.yml)

Skills and scripts I use to run several Claude Code and Codex agents at once: reading what other sessions are doing, sorting open threads by what they need from me, and handing work to cheaper models with the verification built in. Each skill is a self-contained folder you can install on its own.

## Highlights

**peek** reads another running session's transcript straight from disk, so the session being watched never knows. `peek live` lists what is running right now across Claude Code, Codex and Antigravity (project, how long it has been quiet, last exchange), and `peek <id> --last 6` reads one. Every render ends with a `--since N` cursor, so a coach session can follow a driver session without touching it. Processes are joined to their sessions through open file descriptors where the OS allows, which makes the live roster exact rather than a guess from timestamps.

**thread-explainer** turns every open [T3 Code](https://github.com/pingdotgg/t3code) thread into one local page, sorted into lanes by what each thread wants from you (answer it, look then answer, your move, running, nothing to do). It reads T3's own database read-only, the agent judges each thread, and a thread you have dealt with stays hidden until it moves again. **settle-sweep** is the one-line-per-thread version for a quick pass.

**orchestrate** is a reference design for multi-agent delegation with the economics built in. The session model plans, routes and verifies but does not implement; each piece goes to the cheapest model that clears its bar, Claude subagents or Codex workers. Every dispatch is a self-contained ticket with a declared write set, parallel work needs provably disjoint write sets, and a blind verifier gets the original task verbatim, never the worker's account of it. Routing comes from a bundled table of measured cost per finished task, not price per token.

## Skills

| Skill | What it does | Needs |
|---|---|---|
| **Sessions** | | |
| [peek](peek/SKILL.md) | Read another running session's transcript from disk, zero footprint | Node 22 |
| [scan](scan/SKILL.md) | Answer a question about your past Claude Code conversations | Node 22; [cc-browse](https://github.com/thatmike1/cc-browse) optional, makes search ~60x faster |
| [thread-explainer](thread-explainer/SKILL.md) | One page of every open T3 thread, sorted by what each wants from you | Node 22, T3 Code |
| [settle-sweep](settle-sweep/SKILL.md) | One line per open T3 thread: settle it, it needs you, or still running | Node 22, T3 Code |
| [morning](morning/SKILL.md) | Daily briefing from yesterday's sessions, git and notes, with a plan | Node 22 |
| [evening](evening/SKILL.md) | End-of-day receipts: what actually got done, with wall-clock time shared fairly across parallel sessions | Node 22, morning |
| **Delegate** | | |
| [orchestrate](orchestrate/SKILL.md) | Lead plans, routes and verifies; cheaper Claude or Codex workers execute | Codex CLI optional |
| [arena](arena/SKILL.md) | Same prompt to three candidates, ranked against a rubric written first, the best parts grafted into one result | T3 Code |
| **Think and design** | | |
| [oocl](oocl/SKILL.md) | Recompose a page stuck in a narrow centred column so the width carries content | nothing |
| [goblin](goblin/SKILL.md) | Thought structuring: braindump to tasks, decompose, estimate, decide | nothing |
| [wonder-pill](wonder-pill/SKILL.md) | Divergent ideation: invert the hidden assumptions, branch them, render the map as a local page | Node 22 |

arena is adapted from [pstack's arena](https://github.com/cursor/plugins) and wonder-pill from [ara-mkr/Wonder-Pill](https://github.com/ara-mkr/Wonder-Pill), both MIT, with their notices kept in the skill folders. goblin is inspired by [goblin.tools](https://goblin.tools). morning, evening, orchestrate, arena, goblin and wonder-pill work but are not in my daily rotation any more.

## The rest of the setup

These are the general parts of a larger private setup: a day helper that lives in one pinned thread and plans the day out loud, an attention queue of one-thing blocks, on-page feedback notes left on running apps for agents to work through, and about 60 skills shared by Claude Code and Codex from one manifest. More at [thatmike1.dev](https://thatmike1.dev).

## Engineering notes

- `shared/` holds transcript parsers for Claude Code, Codex and Antigravity plus a reader for T3 Code's state, with the facts the formats do not advertise written down in [CLAUDE.md](CLAUDE.md): a subagent's transcript records its parent's session id, so identity comes from the file path, and workflow folders nest exactly one level.
- `pnpm test` runs 100+ tests over the parsers and the T3 readers, plus a check that no skill file names a person or a private path. CI runs it on every push.
- Skill scripts are Node ESM with zero npm dependencies, so a copied skill folder runs as is.

## Install

```bash
git clone https://github.com/thatmike1/claude-skills.git
cd claude-skills
node install.mjs
```

The installer is a React app in the terminal, built with [ink](https://github.com/vadimdemedes/ink), because we can. It needs Node 22+ and pnpm, and installs its own dependencies on first run. It finds every folder with a `SKILL.md`, asks whether to symlink (edits here stay live) or copy (standalone, with the `shared/` parsers copied alongside), runs setup for skills that need it, and installs into `~/.claude/skills/`, plus any subagent definitions a skill ships into `~/.claude/agents/`. `node install.mjs --dry-run` previews without writing.

Or by hand:

```bash
ln -s /path/to/claude-skills/peek ~/.claude/skills/peek      # symlink
cp -r /path/to/claude-skills/goblin ~/.claude/skills/goblin  # copy
```

## Licence

[MIT](LICENSE). arena and wonder-pill keep their upstream MIT notices.
