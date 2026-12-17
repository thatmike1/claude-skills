# claude-skills

A collection of custom skills for Claude Code and compatible agent harnesses.

## Repo Structure

```
install.mjs              — installer entry: env guards, pnpm self-bootstrap, loads src/app.jsx via tsx
src/                      — installer ink (React terminal) app: components/ (UI screens), lib/ (discovery, install, setup writers)
peek/                     — read another running session's transcript from disk (live roster via /proc + session-env, incremental --since cursor)
scan/                     — answer a question about past Claude Code conversations for a date range or project
settle-sweep/             — one line per open T3 thread: settle / needs you / running (reads T3's sqlite, agent judges)
thread-explainer/         — one page of every open T3 thread sorted by what each wants (gather from T3's sqlite, agent judges, build the page)
morning/                  — daily briefing skill (CC + Codex session parsing)
evening/                  — end-of-day receipts: what actually got done today (reuses morning's gather script)
orchestrate/              — frontier lead plans, routes and verifies, cheaper workers execute; a reference design
arena/                    — same prompt to N T3 child candidates, rubric written before they run, pick a base, graft the rest; ported from cursor/plugins pstack, MIT
goblin/                   — neurodivergent thought structuring (compile/decompose/estimate/decide)
oocl/                     — recompose pages stuck in a narrow centred column so the width carries content
wonder-pill/              — divergent ideation (assumption audit -> inverted what-ifs -> local html mind map); ported from ara-mkr/Wonder-Pill, MIT
shared/                   — Claude Code, Codex and Antigravity JSONL discovery, parsing, search, plus T3 Code's state; imported by morning, evening, scan, peek, settle-sweep, thread-explainer
```

## Skill Format

Each skill follows the Claude Code skill convention:
- `SKILL.md` — main instructions with YAML frontmatter (`name`, `description`). Keep under 100 lines, delegate detail to references.
- `plugin.json` — optional package metadata
- `references/` — detailed docs split by topic/mode
- `scripts/` — utility scripts for deterministic operations (parsing, indexing)
- `config.json.example` — template for user-specific config (actual config.json is gitignored)

## Code Conventions

- Skill scripts are Node.js ESM (`.mjs`) with zero npm dependencies — only built-in modules (they get symlinked/copied to `~/.claude/skills/` without node_modules)
- The installer is the one exception: an ink (React terminal) app with npm deps, Node 22+
- Use kebab-case for all file and folder names
- JSDoc comments for functions, lowercase first letter
- No `any` types, no unnecessary abstractions

## Shared Parsers

- **Enumeration lists the directory.** `discoverSessionsFromDisk` walks `~/.claude/projects` itself; `sessions-index.json` is ignored because Claude Code stopped maintaining it — trusting it enumerated a months-old snapshot and hid ~1,000 sessions. Titles and first prompts are read out of the JSONL. `discoverSessionsFromIndex` survives only as a deprecated alias.
- **Subagent transcripts** under `<project>/<session>/subagents/` attach to their parent as `session.subagents` records (`agentId`, `name`, `description`, `agentType`, `model`, `spawnDepth`, `workflowId`, `filePath`), with metadata from the `<name>.meta.json` sidecar. Two things the data does not advertise: a subagent's JSONL records its *parent's* sessionId, so identity has to come from the file path; and nested spawns are written flat into the same directory, so no recursion is needed — `workflows/wf_*/` is the one nested case, walked exactly one level deep, and `journal.jsonl` is bookkeeping rather than a transcript.
- **cc-browse is an optional accelerator.** `shared/cc-browse-source.mjs` shells out to [cc-browse](https://github.com/thatmike1/cc-browse), a separate tool that indexes the same logs into SQLite; with it `cc-search` answers in ~0.3s instead of ~20s and gains `--mode semantic|both`. No cc-browse code is vendored and every call falls back to the pure-Node scan when it is absent. Resolution: `CCBROWSE_PY` → `ccbrowse.py` on PATH → `~/git/cc-browse/ccbrowse.py`; `CC_SKILLS_NO_CCBROWSE=1` disables it.

A Rust rewrite of the indexing was considered and deferred — the index is the win, not the language. Treat it as a decided question rather than unexplored ground.

## Config Pattern

Skills that need user-specific values (API keys, git author, repo paths) use a `config.json` file:
- `config.json.example` is committed (template with placeholder values)
- `config.json` is gitignored (created by installer or manually)
- Scripts load config with defaults fallback so they don't crash without it

## Installer

An ink (React terminal) app. `install.mjs` is a thin entry (Node 22+ guard, TTY guard, pnpm self-bootstrap, tsx JSX loading); the app lives in `src/`. It handles:
- Skill auto-discovery — scans repo dirs for `SKILL.md`, no hardcoded list (new skills appear automatically)
- Checkbox multi-select with installed markers, symlink vs copy install to `~/.claude/skills/`
- Per-skill setup forms driven by field definitions in `src/lib/setup-fields.js` (morning: git author and repos)
- Installing `shared/` alongside when a selected skill imports from it (copy mode would otherwise break `../../shared/*.mjs` imports)
- Removing existing installs before re-installing

## Testing

`pnpm test` runs every suite: the shared parsers, settle-sweep, thread-explainer, and a check that no `SKILL.md` names a person or a private path. CI runs it on every push.

Scripts can also be run directly:
```bash
node morning/scripts/parse-cc-sessions.mjs --from 2026-05-11 --to 2026-05-12
node morning/scripts/parse-codex-sessions.mjs --from 2026-05-11 --to 2026-05-12
node morning/scripts/gather-context.mjs --mode global --range 1day
node peek/scripts/peek.mjs live
node shared/cc-parser.mjs --from 2026-05-11 --to 2026-05-12
node shared/cc-search.mjs "search term" --global --limit 5
node shared/cc-search.mjs "search term" --global --no-accelerate   # force the pure-Node scan
node shared/codex-parser.mjs --from 2026-05-11 --to 2026-05-12
```
