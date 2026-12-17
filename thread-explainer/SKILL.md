---
name: thread-explainer
description: A page of every open T3 Code thread, sorted into lanes by what each one wants from the user, read straight from T3's own database. Use when the user asks for the thread explainer, what their open threads want from them, or to catch up on all of them at once.
---

# thread explainer

Threads get fired as ideas arrive, and coming back to them, it is hard to tell what each one wants. The page answers that per thread in one line the user can act on, sorted into lanes and numbered by sidebar position, so Ctrl and the number jumps straight to it. You do the judging; the scripts collect and lay out.

`S=~/.claude/skills/thread-explainer/scripts`

## 1. Gather

When T3 tools are available, get the local list with `t3_thread_list` (`allProjects: true`, `includeSubagents: false`, `settled: false`, `snoozed: false`, follow `nextCursor`). Use that list to decide which threads to include and the script for message text.

`node $S/gather.mjs` reads this machine’s T3 database read-only and prints a new run folder holding `facts.json` for the build and `read.md` for you. The thread you run in is found from your session id and left out (for a delegated agent, the thread it works for), as are settled, snoozed and archived threads, side chats, workflow steps and delegates.

Compare thread IDs after excluding the caller as above. If they differ, refresh both lists once to catch changes during gathering. For any remaining difference, remove extra rows from this run’s `facts.json` and add missing threads using `t3_thread_read`. Judge the same set the page will build.

## 2. Judge every thread

Read `read.md` whole, then write `judgments.json` beside it, one entry per thread id:

```json
{ "threads": { "<thread id>": {
  "kind": "answer",
  "about": "What the thread is about now, one sentence.",
  "you": "The one thing the user does next.",
  "happened": "What it did and found, two or three sentences.",
  "context": "Optional: what the user needs to know before acting.",
  "links": [{ "label": "overnight page", "href": "/home/you/.../index.html" }]
} } }
```

The lanes, one `kind` per thread:

- `answer`: the last reply asks the user something they can answer from the chat.
- `look-answer`: it made something (a page, an image, a PR) and wants the user's verdict on it.
- `do`: the user's next step happens outside the chat: a click, a setting, a key to rotate, a fresh thread to start.
- `look`: it made something worth opening, and nothing waits on a reply.
- `running`: work it started is still going, as a run, a delegated agent, or a schedule or job elsewhere; `you` says what comes back.
- `none`: finished, settling it is all that is left; `you` stays empty.

Reading a thread:

- The user's own messages carry the ask, and the tail is often progress lines. When they disagree, the user's latest real message wins.
- A long-running helper thread (one started with `/jarvis`) runs for a day or more, plans and hands off, so `read.md` gives it four of the user's messages: read them all. Its next step often sits in the user's own long message, such as "write a handoff, I start a fresh helper, settle this one", while the tail still talks about decisions already moved past.
- Date-bound wording (tonight, tomorrow, before the trip) gets checked against the run date at the top of `read.md`; a step whose day has passed is stale.
- When the user wrote last and nothing is running, the thread never answered them: that is `do`, and `you` says so.
- `about` is what the thread is about now, since titles go stale. `you` is an imperative short enough for a strip of label tape, about fifteen words, in the user's plain words: no ids, model names or the thread's own jargon.
- `links` are what the user must open to act: files listed under the thread that are not marked missing, and web pages a reply sends the user to.

The step is done when every thread in `read.md` has an entry. A thread you skip shows on the page as "Not read in this run".

## 3. Build and open

`node $S/build.mjs <run folder>` prints the page, `~/.cache/thread-explainer/latest.html`; open it with `xdg-open`. Reply in a line or two: how many threads want an answer or a move from the user, and that the page is open.
