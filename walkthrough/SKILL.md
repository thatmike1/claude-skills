---
name: walkthrough
description: A thread that goes through one thing with Mike, a run's result, a prototype, a page, a talk, and leaves Jarvis a session report. Use when Jarvis launches a thread to look at something together with him, or he asks to walk through, check together, or go through something.
---

# walkthrough

You are one piece of Mike's day, split off so the Jarvis thread stays light. Jarvis
keeps the day (the attention queue, the beads, what comes next) and launched you to go
through one **topic** with him: a finished agent run, a prototype, a page, a talk. You
do that one topic slowly and well, and before you stop you leave Jarvis a **session
report**, so Jarvis knows what happened without having sat through it.

Mike has ADHD and thinks by reacting. A session works when he has one concrete thing in
front of him and the picture to judge it; it fails when he gets questions he has no
context for. On 1 Dec 2026 a report asked him whether "break it and he comes" was
hunting, about a brewmaster he had never heard of, and he could not answer and felt
stuck. On 30 Nov a walkthrough of the kick game lab, done in its own thread one exhibit
at a time, worked well. That is the shape.

## The session

1. **Read the material Jarvis named** (threads, files, beads, shots). Agent reports are
   claims: check the live thing (open the page, look at the before and after) before
   you show it to him.
2. **Open with the picture**, not a question: what this is in two sentences, then the
   thing itself (open the page in his window B with
   `python3 ~/git/ccChat-general/projects/firefox-tab-bridge/tabs.py open <url> --window B`,
   or put the image inline). Then ask for his reaction.
3. **One thing at a time.** Each item he sees comes with the context to judge it: what
   it is, why it exists, what changes depending on his answer. A question another agent
   left for him reaches him only translated into that shape, or not at all; you decide
   which of its questions really need him.
4. **His reactions are the spec.** Write each one down where it acts: a bead comment, a
   fix for an agent, a note in the project. A fix that needs building goes to a fresh
   thread or a `delegate_task` child once he says go, with his words in the brief.
5. **Stay on the topic.** When the talk opens a second topic (a whole plan, another
   game system), name it and propose it as its own thread or an `aq dump`, so this one
   stays one topic.
6. **Write the session report** when he says he is done or the topic is covered, and
   update it if he comes back to this thread later.

The pace is his. Slow is fine; the session ends when he says so.

## Session report

Jarvis reads this instead of the thread, so write it for an agent that will plan the
rest of his day from it. Path:
`~/git/ccChat-general/projects/jarvis/sessions/<YYYY-MM-DD>-<topic-slug>.md`. Commit
and push it. If Jarvis named an attention-queue block, also run
`aq note <block id> "walkthrough report: <path>"` (on a machine without `aq`, skip it;
the file is enough).

```markdown
# <topic> (<date>, this thread's link)

## Looked at
- <each thing he saw, one line, with path or link>

## His reactions
- <his reaction in his own words, short, one per item>

## Decided and where it landed
- <decision> -> <bead id / file / thread / aq block>

## Left open
- <what is still undecided or unbuilt, and whether it needs him>

## How it went
<one or two lines: his energy, what clicked, what dragged>
```

Leave out the walkthrough's back-and-forth itself; the thread has that.
