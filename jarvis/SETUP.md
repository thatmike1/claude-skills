# Jarvis setup

Reached from SKILL.md when `jarvis status` shows a webhook missing, or the thread is new.

## The watcher webhook

`jarvis status` says whether a webhook is configured. If not, create one scheduled
task with `schedule_task`: schedule `{type: "webhook"}`, bound to this thread, prompt
`[jarvis event] The watcher fired. Read the new events with jarvis events and follow
the jarvis skill.` Only creation returns the URL: write it to
`~/.config/jarvis/webhook` with mode 0600. If one exists but belongs to an older
Jarvis thread, delete that task and make a new one here. Rename this thread to
Jarvis with `t3_thread_update` and ask him to pin it.

## The morning webhook

The morning event has its own task, so each workday starts a fresh session in this
same pinned thread instead of piling days onto one context. `jarvis status` shows it
as `morningWebhookConfigured`. If it is false, create a second webhook task bound to
this thread with `freshSession: true`, prompt `[jarvis event] Morning: a new day
starts a fresh session in this thread (id <this thread's id>). Read the newest events
with jarvis events and follow the jarvis skill.`, and write its URL to
`~/.config/jarvis/webhook-morning` (mode 0600). Without it, mornings fall back to the
main webhook. Weekends have no morning event, so a weekend continues the last session
unless he types `/clear`.

The URL is a relay outside his machine. The watcher sends only an event type and an
id, and you treat even those as a hint: the truth is `jarvis events --since <id>`.
