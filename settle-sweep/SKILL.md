---
name: settle-sweep
description: Answers "what can I settle", "what's open", "which threads can I close" with one line per open T3 Code thread, settle it, it needs the user, or still running, read from T3's own database. Use for any quick pass over the user's open threads; the full page of every thread is thread-explainer.
---

# settle sweep

Threads stay open after they are done, and the sidebar fills with ones the user could close. The sweep says which, in a reply the user can act on without opening any of them.

## Run

When T3 tools are available, get the local list with `t3_thread_list` (`allProjects: true`, `includeSubagents: false`, `settled: false`, `snoozed: false`, follow `nextCursor`). Use that list for membership and the script for message text. Skip the calling thread. If the lists differ, omit script-only rows and read missing threads with `t3_thread_read`.

`node ~/.claude/skills/settle-sweep/scripts/sweep.mjs` prints open threads on this machine, newest first: title, status, how long it has been quiet, its link, the user's last real message and the agent's last words. It skips settled, snoozed and archived threads, side chats, workflow steps, delegates and the current thread.

## Judge

One line per thread, led by its link exactly as printed, so the line is clickable:

- `settle: why` — finished, or its next step is already tracked somewhere else.
- `needs you: the decision` — the last reply asks the user something, or the user wrote last and nothing answered.
- `running: what comes back` — a run, delegated agent or job it started is still going.

The user's latest real message beats the agent's tail when they disagree. Date-bound wording (tonight, tomorrow) is checked against today; a step whose day has passed is stale.

When 400 characters of last words are not enough to judge, read that one thread with `t3_thread_read` (low `limit`, `maxCharsPerItem` around 1500) rather than guessing.

## Settling

Never write to T3's database, it has one writer. With `t3_thread_organize` available, offer to settle the finished ones and do it on the user's yes; without it, the user clicks. Lead the reply with the count they can settle, then the lines, settles first.

The whole board, sorted into lanes on a page, is the `thread-explainer` skill.
