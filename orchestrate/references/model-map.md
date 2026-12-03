# model map

Bundled copy of the canonical model map, synced by `./refresh.py` in this folder; do not edit it
here, the next sync overwrites it. Which model at which reasoning effort, judged on what it costs
to finish a task rather than on price per token. Data comes from Artificial Analysis, Design Arena
and Arena.ai.

## how to read it

A model appears once per reasoning effort, because effort changes cost more than the model choice
often does. The columns that matter:

- **$/task** is real money to complete one Intelligence Index task, reasoning tokens included.
  A model can be cheap per token and expensive per answer.
- **out tok/task** is output tokens burned per task, reasoning included. It drives the cost, the
  wait, and on a subscription it is the thing the quota is actually made of.
- **design / webdev** are human-preference Elo from Design Arena and Arena.ai. Neither is in the
  Intelligence Index, which measures reasoning and coding correctness and has nothing to say about
  whether the result looks like something a person would want to use.
- **~s/task** is out tok/task over tok/s. A floor on wall-clock that ignores time-to-first-token
  and multi-turn overhead, so treat it as a comparison scale rather than a prediction.

## what none of these boards measure

Three named blind spots. A model can be ahead on any of them and the table will not move.

**The agent harness.** The free model feed does not provide the separate Coding Agent
Index. A model's Intelligence Index, coding composite and performance inside a particular
agent harness are distinct results. Missing harness results remain unknown; a model-level
score establishes neither a floor nor a ceiling for an untested agent workflow.

**Code-authored 3D and CAD geometry.** Writing Blender Python that produces good geometry is not
reasoning correctness, is not a 2D design, and is not a web build, so the Intelligence Index,
Design Arena and Arena.ai WebDev are all blind to it. On one matched prompt - a low-poly taxi, run
through Fable 5.1 and Astra - Astra was clearly the better model: tyres with tread and sidewall
geometry against smooth discs, a fine mesh grille with a chrome surround against a few flat slats,
readable licence-plate text against a blank rectangle, mirrors on stalks, bumper overriders, and a
modelled interior visible through the glass. One prompt establishes that the axis exists and that
this map is blind to it. It does not measure a margin. A public benchmark for exactly this does
exist - 3DCodeBench (Google DeepMind, Google Research and USC, arXiv 2606.01057) with a live
human-preference 3DCodeArena - but as of 7 September 2026 its leaderboard has rated neither Astra
nor Opus 5 nor Fable 5.1, and its top entry, Fable 5, rests on 97 games with a 73-point confidence
interval. **Do not read a near-tied intelligence score as "interchangeable" for 3D work.**

**Anything a preference board votes on in one shot.** Design Arena votes on a single generated
design and Arena.ai's WebDev row is a multi-turn Codex-harness build. They put Astra seventh and
first respectively. That is not noise between them; they are measuring different jobs.

## Fable 5.2, checked 10 November 2026

Released 9 November 2026 at $8/$40 per million (cache read $0.20), 20% under Fable 5.1's
$10/$50 and twice Opus 5.5. Five effort rows, all on the same v5 index as the rest of this
refresh; the recovered formula reproduces AA's own cost per task ($26.539 at max).

It tops the index at every rung that matters, and it is token-thrifty below max:

- **Low (53.9, $3.10, 35,860 tokens) beats Opus 5.5 high** (51.8, $3.47, 60,071) for less
  money and 60% of the tokens. It is also above every Fable 5.1 row.
- **Medium (56.4, $3.80, 43,131)** sits a point under Opus 5.5 xhigh (57.4, $6.05) for 63% of
  the price, on the same output tokens as Opus 5.5 medium (48.2).
- **High (61.8, $9.08, 97,841) beats Opus 5.5 max** (59.1, $10.04, 173,313) on 56% of the tokens.
- **Xhigh is the skip:** 0.4 points over high for 1.65x the tokens and 1.6x the cost.
- **Max (64.6) is the quota trap:** 273,776 output tokens and $26.54 a task, about 2.6x Opus 5.5 max.

Coding and agentic composites are null for every row, which is where Fable 5.1 used to lead,
so the coding case rests on the vendor's own claims until AA publishes them. AA's measured
time to first token is about four minutes (253 s median at max) at 95 tok/s, so a Fable task
is slow to start even when it is short.

On a Claude subscription Fable draws on its own sub-cap of the weekly limit and, per
Anthropic, uses limits faster than other models; the exchange rate against Opus tokens is not
published, so the token columns above do not translate straight into quota. Launch offer: Max
plans get one to three Fable limit resets depending on subscription length, usable until
8 March 2027 from Settings > Usage; a reset restores Fable weekly usage and refills the whole
five-hour window.

## GPT-6.2 Sol and GPT-6.2 Astra, checked 18 November 2026

Released 17 November 2026. Sol keeps 6.1 Sol's $2/$10 per million (cached $0.10; Codex
50 / 2.5 / 250 credits per million input, cached input, output). Astra drops to $8/$40,
cached $0.40, from GPT-6 Astra's $10/$50/$1.00 (Codex 200 / 10 / 1,000, from 250 / 25 /
1,250). Five effort rows each on the same v5 index; the recovered formula reproduces AA's own
cost per task on all ten new rows, and on 133 of 133 priced rows overall.

**6.2 Sol is a free upgrade on the index.** It gains 3 to 6 points at every rung for about
the same money, and runs nearly twice as fast per token (91 to 116 tok/s against 48 to 62):

- **Low (40.6, $0.18, 5,980 tokens, 85 s)** beats 6.1 Sol low by 6 points and Terra medium
  (38.2, $0.17, 10,875 tokens, 172 s) on half the tokens and half the time. Terra low (29.4,
  $0.07) is still the cheapest useful row.
- **Medium (52.7, $0.41)** matches 6.1 Sol xhigh (52.5, $0.76) at about half the cost.
- **High (54.9, $0.56, 20,160 tokens, 259 s)** costs less than 6.1 Sol high (50.3, $0.59), beats
  Opus 5.5 high (51.8, $3.46) and Fable 5.2 low (53.9, $3.10) at a sixth of their cost, and
  takes about 60% of 6.1 Sol high's time per task.
- **Xhigh (55.7, $0.65)** adds under a point over high; **max (57.3, $1.01, 40,360 tokens)**
  is still cheaper than 6.1 Sol max (54.6, $1.27, 67,824 tokens).

The catch is the part this table does not show. AA's separate Coding Agent Index (Codex
harness, max effort) has 6.2 Sol **3 points below 6.1 Sol**, driven by a 14-point drop on
SWE-Atlas-QnA, where it more often leaves key facts out of its answers. That is the job Sol
is routed to here (defined tasks, research, review), so the index gain does not settle it.

**6.2 Astra is the new second model on the index and the cheap road to the top.** Low 45.7
($0.66), medium 57.0 ($1.62), high 60.1 ($2.07, 17,828 tokens), xhigh 61.6 ($2.52, 22,238),
max 62.1 ($4.00, 41,029). Medium already matches GPT-6 Astra max (56.9, $6.24) at a quarter of
the cost. High beats Opus 5.5 max (59.1, $10.04, 173,313 tokens) at a fifth of the cost on a
tenth of the tokens. Xhigh sits level with Fable 5.2 high (61.8, $9.08, 97,841 tokens) at 28%
of the cost and 23% of the tokens; only Fable 5.2 max (64.6, $26.54) is above it. It streams
slowly (33 to 41 tok/s below max), so high still takes 321 s a task against Sol high's 259 s.
AA puts it first on AA-3D (1318 against Fable 5.2's 1271), has OpenAI leading
Terminal-Bench-Science, and has it flat with GPT-6 Astra on the Coding Agent Index. When it
does not know a factual answer it guesses rather than abstains 59% of the time at max (Sol 55%).

The hands-on report is the opposite of the index. On Nerd Snipe's 17 November episode
("Astra 6.2 Is A Step Back") the hosts call it hugely capable and miserable to work with:
best in their code-review bench and strong at 3D, but its explanations are close to
unreadable, it buries the important finding, it needs a tightly specified task to stay on
course, and on a long unattended goal (make a Rust TypeScript compiler faster and smaller) it
made the binary about 40% smaller and the compiler 56% slower. Their working pattern was
Astra for the hard part and a Claude model to explain what it did. Sol 6.2 is not discussed
in that episode.

**Routing is unchanged.** Sol 6.1 at high stays the defined-task and review worker until a
trial on real tasks shows whether 6.2's index and speed gains survive its coding-agent drop;
Astra stays a by-choice model. GPT-6.1 Terra stays current. Sources:
[OpenAI's announcement](https://openai.com/index/introducing-gpt-6-2-astra-sol/),
[the Codex rate card](https://learn.chatgpt.com/docs/pricing),
[AA's launch article](https://artificialanalysis.ai/articles/openai-has-the-2-model-in-the-intelligence-index-with-the-release-of-gpt-6-2-astra-and-gpt-6-2-sol).

## current evidence, checked 4 November 2026

AA's live page reports v5.0.1; its free API labels the version `5`. Compare only
within this refresh. The v4.3 analysis is retained in
[the historical snapshot](research/v4.3-routing-snapshot.md), not used for routing.
The live registry has nine evaluations. In particular, Omniscience has 3,000 tasks,
FrontierCode 2.0 has 132, and CritPt uses its 40-task hard subset. Regeneration
fails if the registry cannot be recovered, rather than mixing new scores with an old formula.

Terra has all six effort rows, including non-reasoning. Intelligence, cost,
weighted token splits, speed and latency are available. Coding and agentic composite
indices are null for every Terra row. Individual coding evaluations are available:
for example Terra medium scores 32.3% on Terminal-Bench 4.0 and 34.5% on FrontierCode
2.0. Missing composites do not mean coding was never tested. Healthcare is available
only at max. Design Arena's Terra Elo is a family-level vote; Arena WebDev has no
Terra match. The WebDev refresh returned HTTP 403, so its cached date remains visible.
There is no local Terra CLI benchmark in `measured.json`, nor a verified browser trial.

Terra medium (38.2, $0.1688, 10,875 output tokens) is a stronger bulk-work candidate
than Haiku high (29.9, $0.1586, 88,064 tokens) on this index. Haiku remains the
Claude-side narrow-read option. This comparison is API economics, not a measurement
of subscription usage or task reliability. Codex credits weight input and cached
input too; output tokens alone do not determine the quota bill.

The routing rules in use take precedence: Opus 5.5 medium for code and design, high for harder
work; Sol high for defined tasks, research and review, medium for browser use;
Terra medium for clearly specified small changes and low only for bulk reads;
Haiku medium for Claude-side bulk, high for harder reads; Sonnet high for research
sweeps under Claude. Astra and Fable run only when the user picks them. Luna is reserved for huge
trivial sieves. No benchmark here establishes a reason to change those rules.

Sources: [Terra release](https://artificialanalysis.ai/models/releases/gpt-6-1-terra),
[AA methodology](https://artificialanalysis.ai/methodology/intelligence-benchmarking),
the authenticated free API and the live evaluation-page registry captured in
`fixtures/aa-eval-registry-2026-11-04.js`. Raw results are summarized in
[the review](research/2026-11-04-review.md).

<!-- DATA -->

Artificial Analysis Intelligence Index v5, refreshed 2026-12-01. 547 available operating points, 112 of them in the current set defined by `focus.py`. Design and webdev columns are human-preference Elo from Design Arena and Arena.ai (board updated 2026-12-01); a `*` means the Elo is for the model family rather than that exact effort level, because those boards mostly vote without naming an effort setting. Regenerate with `./refresh.py`.

A `-` means unavailable, never zero. Zero is printed numerically. Time per task uses AA’s benchmark-weighted generation time, excluding latency and tool time. A `~` marks the fallback estimate, output tokens divided by the free feed’s median output tokens/s.

## the current set

| model | intel | coding | agentic | design | webdev | $/task | out tok/task | s/task |
|---|---|---|---|---|---|---|---|---|
| Claude Fable 5.2 (Max, Default Fallback) | 64.8 | - | - | 1406 * | - | $26.539 | 273,776 | 2504 |
| GPT-6.2 Astra (Max) | 62.2 | - | - | 1391 * | - | $3.998 | 41,029 | 1020 |
| Claude Fable 5.2 (Xhigh, Default Fallback) | 62.2 | - | - | 1406 * | - | $14.829 | 161,944 | 1492 |
| Claude Fable 5.2 (High, Default Fallback) | 61.9 | - | - | 1406 * | - | $9.078 | 97,841 | 910 |
| GPT-6.2 Astra (Xhigh) | 61.8 | - | - | 1391 * | - | $2.521 | 22,238 | 567 |
| Gemini 4 Neon (Xhigh) | 61.5 | - | - | 1383 * | - | $6.445 | 141,631 | 1384 |
| GPT-6.2 Astra (High) | 60.3 | - | - | 1391 * | - | $2.074 | 17,828 | 448 |
| Gemini 4 Carbon (High) | 60.1 | - | - | 1383 * | - | $7.755 | 122,768 | 2045 |
| Gemini 4 Neon (High) | 59.8 | - | - | 1383 * | - | $3.743 | 90,188 | 931 |
| Claude Opus 5.5 (Max, Default Fallback) | 59.1 | - | - | 1378 * | 1814 | $10.036 | 173,313 | 1509 |
| Gemini 4 Carbon (Medium) | 58.4 | - | - | 1383 * | - | $6.586 | 103,012 | 1573 |
| Claude Opus 5.5 (Xhigh, Default Fallback) | 57.5 | - | - | 1378 * | - | $6.047 | 103,395 | 959 |
| GPT-6.2 Sol (Max) | 57.3 | - | - | 1413 * | - | $1.014 | 40,360 | 634 |
| GPT-6.2 Astra (Medium) | 57.0 | - | - | 1391 * | - | $1.618 | 13,165 | 329 |
| Claude Fable 5.2 (Medium, Default Fallback) | 56.3 | - | - | 1406 * | - | $3.803 | 43,131 | 403 |
| GPT-6.2 Sol (Xhigh) | 55.6 | - | - | 1413 * | - | $0.648 | 24,323 | 381 |
| Gemini 4 Neon (Medium) | 54.9 | - | - | 1383 * | - | $1.905 | 50,000 | 504 |
| GPT-6.2 Sol (High) | 54.8 | - | - | 1413 * | - | $0.564 | 20,160 | 335 |
| Claude Sonnet 5.5 (Max, Default Fallback) | 54.7 | - | - | 1361 * | - | $10.021 | 285,387 | 1890 |
| Gemini 4 Carbon (Low) | 54.2 | - | - | 1383 * | - | $7.187 | 86,165 | 1713 |
| Gemini 4 Hydrogen (Xhigh) | 54.1 | - | - | 1375 * | - | $3.160 | 154,406 | 912 |
| Claude Fable 5.2 (Low, Default Fallback) | 53.9 | - | - | 1406 * | - | $3.097 | 35,860 | 333 |
| GPT-6.2 Sol (Medium) | 52.4 | - | - | 1413 * | - | $0.406 | 13,651 | 220 |
| Claude Opus 5.5 (High, Default Fallback) | 51.8 | - | - | 1378 * | - | $3.465 | 60,071 | 574 |
| GPT-6.1 Terra (Max) | 51.4 | - | - | 1337 * | - | $0.961 | 59,883 | 935 |
| Gemini 4 Hydrogen (High) | 51.0 | - | - | 1375 * | - | $1.873 | 84,978 | 505 |
| Gemini 4 Argon (High) | 50.5 | - | - | 1366 * | 1678 | $7.062 | 116,368 | 1495 |
| Claude Sonnet 5.5 (Xhigh, Default Fallback) | 49.9 | - | - | 1361 * | 1773 | $4.092 | 122,205 | 861 |
| Muse Wonder Full (Max) | 49.9 | - | - | - | - | - | 88,476 | - |
| Claude Opus 5.5 (Medium, Default Fallback) | 48.3 | - | - | 1378 * | - | $2.451 | 43,817 | 433 |
| Gemini 4 Argon (Medium) | 47.7 | - | - | 1366 * | - | $8.629 | 100,407 | 1379 |
| Kimi K3.1 Pro | 46.6 | - | - | 1367 * | - | $3.681 | 72,239 | 2067 |
| GPT-6.2 Astra (Low) | 45.7 | - | - | 1391 * | - | $0.662 | 5,216 | 135 |
| GPT-6.1 Terra (Xhigh) | 45.3 | - | - | 1337 * | - | $0.401 | 26,200 | 405 |
| Gemini 4 Neon (Low) | 44.1 | - | - | 1383 * | - | $0.882 | 21,726 | 228 |
| Muse Wonder (Max) | 43.7 | - | - | 1427 * | - | $6.952 | 96,063 | 1218 |
| Qwen4 Max | 42.8 | - | - | - | - | $3.268 | 104,940 | 1262 |
| GPT-6.1 Terra (High) | 42.5 | - | - | 1337 * | - | $0.259 | 16,746 | 268 |
| Claude Sonnet 5.5 (High, Default Fallback) | 41.5 | - | - | 1361 * | 1716 | $1.636 | 58,421 | 442 |
| Gemini 4 Hydrogen (Medium) | 41.1 | - | - | 1375 * | - | $0.798 | 39,353 | 241 |
| GPT-6.2 Sol (Low) | 40.6 | - | - | 1413 * | - | $0.184 | 5,980 | 99 |
| Muse Wonder (High) | 40.5 | - | - | - | - | $4.561 | 67,927 | 873 |
| GPT-6.1 Terra (Medium) | 38.1 | - | - | 1337 * | - | $0.169 | 10,875 | 177 |
| Claude Haiku 5.5 (Max) | 36.5 | - | - | 1305 * | - | $0.411 | 225,966 | 919 |
| Muse Ember (Max) | 36.1 | - | - | - | - | $0.136 | 84,482 | 241 |
| Grok 4.7 (Xhigh) | 35.4 | - | - | 1293 * | 1638 | $7.771 | 104,531 | 1358 |
| Grok 4.7 (High) | 35.2 | - | - | 1293 * | - | $6.184 | 89,127 | 1130 |
| Claude Opus 5.5 (Low, Default Fallback) | 34.8 | - | - | 1378 * | - | $0.976 | 19,060 | 183 |
| Claude Haiku 5.5 (Xhigh) | 34.6 | - | - | 1305 * | - | $0.248 | 136,177 | 605 |
| Muse Ember (Xhigh) | 34.2 | - | - | - | - | $0.116 | 72,365 | 206 |
| DeepSeek V4.1 Flash 1017 (Max) | 32.4 | - | - | 1342 * | - | $0.602 | 138,962 | 834 |
| GLM-5.3 (Max) | 31.6 | - | - | - | 1622 | $5.009 | 118,987 | 1490 |
| Grok 4.7 (Low) | 31.1 | - | - | 1293 * | - | $2.922 | 42,670 | 582 |
| Claude Sonnet 5.5 (Medium, Default Fallback) | 30.9 | - | - | 1361 * | - | $0.781 | 30,746 | 226 |
| GPT-6.1 Terra (Non-reasoning) | 30.5 | - | - | 1337 * | - | $0.226 | 9,488 | 161 |
| Claude Haiku 5.5 (High) | 30.0 | - | - | 1305 * | - | $0.159 | 88,064 | 405 |
| GPT-6.1 Terra (Low) | 29.4 | - | - | 1337 * | - | $0.071 | 4,422 | 76 |
| MiniMax-M3.1-Flash | 29.1 | - | - | - | - | $0.492 | 138,378 | 1097 |
| DeepSeek V4.1 Flash 1017 (High) | 28.7 | - | - | 1342 * | - | $0.456 | 110,430 | 641 |
| Qwen3.8-Flash-Next | 28.5 | - | - | - | 1632 * | $0.572 | 147,911 | 1738 |
| GPT-6 Luna (Max) | 27.9 | - | - | 1317 * | 1582 | $0.152 | 75,296 | 541 |
| GLM-5.3-Flash (Max) | 27.7 | - | - | - | 1610 * | $0.583 | 134,205 | 2561 |
| Gemini 4 Hydrogen (Low) | 26.9 | - | - | 1375 * | - | $0.367 | 14,074 | 91 |
| Claude Sonnet 5.5 (Low, Default Fallback) | 25.6 | - | - | 1361 * | - | $0.511 | 20,856 | 159 |
| Muse Spark Open (Xhigh) | 24.9 | - | - | 1352 * | - | $1.766 | 66,440 | 323 |
| Claude Haiku 5.5 (Medium) | 24.6 | - | - | 1305 * | - | $0.092 | 53,335 | 254 |
| GPT-6 Luna (Xhigh) | 23.5 | - | - | 1317 * | - | $0.104 | 43,893 | 347 |
| DeepSeek V4 Pro 0813 (Max) | 23.1 | - | - | - | - | $1.769 | 98,733 | 1304 |
| GLM-5.3 (Low) | 23.1 | - | - | - | 1622 * | $1.575 | 51,986 | 701 |
| GPT-6 Luna (High) | 21.5 | - | - | 1317 * | - | $0.073 | 32,839 | 269 |
| DeepSeek V4 Pro 0813 (High) | 20.8 | - | - | - | - | $0.849 | 70,314 | 896 |
| Qwen3.8 27B (Xhigh) | 20.1 | - | - | - | 1592 * | $3.532 | 110,016 | 1647 |
| MiniMax-M3 | 19.0 | - | - | 1297 * | 1482 * | $1.291 | 91,939 | 976 |
| Claude Haiku 5.5 (Low) | 18.6 | - | - | 1305 * | - | $0.044 | 28,161 | 134 |
| GPT-6 Luna (Medium) | 18.5 | - | - | 1317 * | - | $0.042 | 19,823 | 168 |
| DeepSeek V4.1 Flash 1017 (Non-reasoning) | 18.5 | - | - | 1342 * | - | $0.425 | 65,358 | 420 |
| Qwen3.8 27B (Medium) | 17.5 | - | - | - | 1592 * | $2.508 | 88,431 | 1404 |
| Qwen3.8 27B (Low) | 15.7 | - | - | - | 1592 * | $1.906 | 80,176 | 1186 |
| DeepSeek V4 Pro 0813 (Non-reasoning) | 12.6 | - | - | - | - | $0.977 | 71,588 | 971 |
| Qwen3.8 27B (Non-reasoning) | 10.0 | - | - | - | 1592 * | $4.629 | 44,867 | 792 |
| GPT-6 Luna (Low) | 9.7 | - | - | 1317 * | - | $0.005 | 3,296 | 31 |
| GPT-6 Luna (Non-reasoning) | 9.4 | - | - | 1317 * | - | $0.071 | 10,059 | 99 |
| Muse Glimmer (High) | 6.3 | - | - | - | 1355 * | $0.149 | 26,067 | 279 |
| Gemma 4 E4B (Reasoning) | 4.8 | - | - | - | - | - | 16,185 | - |
| Gemma 4 31B (Reasoning) | 4.4 | - | - | - | 1365 * | - | - | - |
| Gemma 4 26B A4B (Reasoning) | 4.0 | - | - | - | 1359 * | $0.158 | 113,920 | 1028 |
| Gemma 4 12B (Non-reasoning) | - | - | - | - | - | - | - | - |
| Gemma 3 270M | - | - | - | - | - | - | - | - |
| Qwen3 Omni 30B A3B Instruct | - | - | - | - | - | - | - | - |
| o3 | - | - | - | - | - | - | - | - |
| Qwen3 Next 80B A3B Instruct | - | - | - | - | - | - | - | - |
| Llama 3.1 Instruct 405B | - | - | - | - | - | - | - | - |
| Gemma 4 E4B (Non-reasoning) | - | - | - | - | - | - | - | - |
| Astra for Law 6.2 (Max) | - | - | - | - | - | - | - | - |
| Kimi Linear 48B A3B Instruct | - | - | - | - | - | - | - | - |
| Llama 3.2 Instruct 11B (Vision) | - | - | - | - | - | - | - | - |
| Gemma 4 26B A4B (Non-reasoning) | - | - | - | - | 1359 * | - | - | - |
| Gemma 4 E2B (Non-reasoning) | - | - | - | - | - | - | - | - |
| DeepSeek V4 Flash Vision (Max) | - | - | - | - | - | - | - | - |
| Qwen3.8 2.4T A95B | - | - | - | - | - | - | - | - |
| Llama 4 Maverick | - | - | - | 912 * | - | - | - | - |
| Llama 3.3 Instruct 70B | - | - | - | - | - | - | - | - |
| Llama 3.2 Instruct 90B (Vision) | - | - | - | - | - | - | - | - |
| Gemini 3 Deep Think | - | - | - | - | - | - | - | - |
| Llama 4 Scout | - | - | - | 791 * | - | - | - | - |
| Gemma 4 E2B (Reasoning) | - | - | - | - | - | - | - | - |
| Qwen3 Omni 30B A3B (Reasoning) | - | - | - | - | - | - | - | - |
| DiffusionGemma 26B A4B | - | - | - | - | - | - | - | - |
| Qwen3 Next 80B A3B (Reasoning) | - | - | - | - | - | - | - | - |
| Gemma 4 31B (Non-reasoning) | - | - | - | - | 1365 * | - | - | - |
| Qwen3 Coder Next | - | - | - | - | - | - | - | - |
| Gemma 4 12B (Reasoning) | - | - | - | - | - | - | - | - |

## token efficiency

Sorted by output tokens spent per point of intelligence, cheapest first. On a subscription this describes output verbosity, not the full quota bill: input and cached input can carry different credit rates. Read the plan meter too.

`answer` is the response the caller receives and `reasoning` is the scratchpad, billed as output and then discarded. The share is how a vendor's effort dial is actually implemented, and it moves between generations of the same model without the dial names changing, so a jump in score at the same effort label is worth reading here before crediting it to the model.

| model | intel | out tok/task | answer | reasoning | reasoning % | intel per 10k out tok | $/task | access |
|---|---|---|---|---|---|---|---|---|
| GPT-6.2 Astra (Low) | 45.7 | 5,216 | 3,741 | 1,476 | 28% | 87.6 | $0.662 | ChatGPT sub |
| GPT-6.2 Sol (Low) | 40.6 | 5,980 | 4,670 | 1,310 | 22% | 67.9 | $0.184 | ChatGPT sub |
| GPT-6.1 Terra (Low) | 29.4 | 4,422 | 3,472 | 950 | 21% | 66.5 | $0.071 | ChatGPT sub |
| GPT-6.2 Astra (Medium) | 57.0 | 13,165 | 7,617 | 5,547 | 42% | 43.3 | $1.618 | ChatGPT sub |
| GPT-6.2 Sol (Medium) | 52.4 | 13,651 | 9,249 | 4,402 | 32% | 38.4 | $0.406 | ChatGPT sub |
| GPT-6.1 Terra (Medium) | 38.1 | 10,875 | 6,821 | 4,055 | 37% | 35.0 | $0.169 | ChatGPT sub |
| GPT-6.2 Astra (High) | 60.3 | 17,828 | 9,897 | 7,931 | 44% | 33.8 | $2.074 | ChatGPT sub |
| GPT-6.1 Terra (Non-reasoning) | 30.5 | 9,488 | 9,488 | 0 | 0% | 32.1 | $0.226 | ChatGPT sub |
| GPT-6 Luna (Low) | 9.7 | 3,296 | 2,594 | 702 | 21% | 29.4 | $0.005 | ChatGPT sub |
| GPT-6.2 Astra (Xhigh) | 61.8 | 22,238 | 11,143 | 11,095 | 50% | 27.8 | $2.521 | ChatGPT sub |
| GPT-6.2 Sol (High) | 54.8 | 20,160 | 12,044 | 8,116 | 40% | 27.2 | $0.564 | ChatGPT sub |
| GPT-6.1 Terra (High) | 42.5 | 16,746 | 9,129 | 7,618 | 45% | 25.4 | $0.259 | ChatGPT sub |
| GPT-6.2 Sol (Xhigh) | 55.6 | 24,323 | 13,268 | 11,055 | 45% | 22.9 | $0.648 | ChatGPT sub |
| Gemini 4 Neon (Low) | 44.1 | 21,726 | 12,822 | 8,904 | 41% | 20.3 | $0.882 | Google AI Pro via Antigravity |
| Gemini 4 Hydrogen (Low) | 26.9 | 14,074 | 7,971 | 6,103 | 43% | 19.1 | $0.367 | Google AI Pro via Antigravity |
| Claude Opus 5.5 (Low, Default Fallback) | 34.8 | 19,060 | 12,196 | 6,864 | 36% | 18.3 | $0.976 | Claude sub |
| GPT-6.1 Terra (Xhigh) | 45.3 | 26,200 | 12,006 | 14,193 | 54% | 17.3 | $0.401 | ChatGPT sub |
| GPT-6.2 Astra (Max) | 62.2 | 41,029 | 14,880 | 26,150 | 64% | 15.2 | $3.998 | ChatGPT sub |
| Claude Fable 5.2 (Low, Default Fallback) | 53.9 | 35,860 | 19,357 | 16,503 | 46% | 15.0 | $3.097 | Claude sub |
| GPT-6.2 Sol (Max) | 57.3 | 40,360 | 17,561 | 22,800 | 56% | 14.2 | $1.014 | ChatGPT sub |
| Claude Fable 5.2 (Medium, Default Fallback) | 56.3 | 43,131 | 22,456 | 20,675 | 48% | 13.1 | $3.803 | Claude sub |
| Claude Sonnet 5.5 (Low, Default Fallback) | 25.6 | 20,856 | 12,298 | 8,559 | 41% | 12.3 | $0.511 | Claude sub |
| Claude Opus 5.5 (Medium, Default Fallback) | 48.3 | 43,817 | 23,140 | 20,676 | 47% | 11.0 | $2.451 | Claude sub |
| Gemini 4 Neon (Medium) | 54.9 | 50,000 | 26,106 | 23,894 | 48% | 11.0 | $1.905 | Google AI Pro via Antigravity |
| Gemini 4 Hydrogen (Medium) | 41.1 | 39,353 | 18,763 | 20,590 | 52% | 10.4 | $0.798 | Google AI Pro via Antigravity |
| Claude Sonnet 5.5 (Medium, Default Fallback) | 30.9 | 30,746 | 16,377 | 14,369 | 47% | 10.1 | $0.781 | Claude sub |
| GPT-6 Luna (Non-reasoning) | 9.4 | 10,059 | 10,059 | 0 | 0% | 9.3 | $0.071 | ChatGPT sub |
| GPT-6 Luna (Medium) | 18.5 | 19,823 | 8,781 | 11,043 | 56% | 9.3 | $0.042 | ChatGPT sub |
| Claude Opus 5.5 (High, Default Fallback) | 51.8 | 60,071 | 28,510 | 31,561 | 53% | 8.6 | $3.465 | Claude sub |
| GPT-6.1 Terra (Max) | 51.4 | 59,883 | 20,521 | 39,362 | 66% | 8.6 | $0.961 | ChatGPT sub |
| Grok 4.7 (Low) | 31.1 | 42,670 | 20,996 | 21,674 | 51% | 7.3 | $2.922 | API only |
| Claude Sonnet 5.5 (High, Default Fallback) | 41.5 | 58,421 | 26,680 | 31,741 | 54% | 7.1 | $1.636 | Claude sub |
| Gemini 4 Neon (High) | 59.8 | 90,188 | 43,907 | 46,280 | 51% | 6.6 | $3.743 | Google AI Pro via Antigravity |
| Claude Haiku 5.5 (Low) | 18.6 | 28,161 | 12,881 | 15,280 | 54% | 6.6 | $0.044 | Claude sub |
| GPT-6 Luna (High) | 21.5 | 32,839 | 11,221 | 21,618 | 66% | 6.5 | $0.073 | ChatGPT sub |
| Kimi K3.1 Pro | 46.6 | 72,239 | 28,009 | 44,230 | 61% | 6.5 | $3.681 | Kimi plan |
| Claude Fable 5.2 (High, Default Fallback) | 61.9 | 97,841 | 39,600 | 58,241 | 60% | 6.3 | $9.078 | Claude sub |
| Gemini 4 Carbon (Low) | 54.2 | 86,165 | 53,769 | 32,396 | 38% | 6.3 | $7.187 | Google AI Ultra via Antigravity |
| Gemini 4 Hydrogen (High) | 51.0 | 84,978 | 37,472 | 47,507 | 56% | 6.0 | $1.873 | Google AI Pro via Antigravity |
| Muse Wonder (High) | 40.5 | 67,927 | 29,177 | 38,750 | 57% | 6.0 | $4.561 | Meta API |
| Gemini 4 Carbon (Medium) | 58.4 | 103,012 | 46,808 | 56,204 | 55% | 5.7 | $6.586 | Google AI Ultra via Antigravity |
| Muse Wonder Full (Max) | 49.9 | 88,476 | 33,796 | 54,679 | 62% | 5.6 | - | Muse Code plan |
| Claude Opus 5.5 (Xhigh, Default Fallback) | 57.5 | 103,395 | 39,632 | 63,763 | 62% | 5.6 | $6.047 | Claude sub |
| GPT-6 Luna (Xhigh) | 23.5 | 43,893 | 13,873 | 30,020 | 68% | 5.4 | $0.104 | ChatGPT sub |
| Gemini 4 Carbon (High) | 60.1 | 122,768 | 50,590 | 72,178 | 59% | 4.9 | $7.755 | Google AI Ultra via Antigravity |
| Gemini 4 Argon (Medium) | 47.7 | 100,407 | 45,342 | 55,065 | 55% | 4.8 | $8.629 | Google AI Pro via Antigravity |
| Muse Ember (Xhigh) | 34.2 | 72,365 | 28,268 | 44,097 | 61% | 4.7 | $0.116 | Plan access unverified |
| Claude Haiku 5.5 (Medium) | 24.6 | 53,335 | 21,244 | 32,091 | 60% | 4.6 | $0.092 | Claude sub |
| Muse Wonder (Max) | 43.7 | 96,063 | 37,479 | 58,584 | 61% | 4.5 | $6.952 | Meta API |
| GLM-5.3 (Low) | 23.1 | 51,986 | 16,324 | 35,661 | 69% | 4.4 | $1.575 | GLM plan |
| Gemini 4 Neon (Xhigh) | 61.5 | 141,631 | 61,127 | 80,503 | 57% | 4.3 | $6.445 | Google AI Pro via Antigravity |
| Gemini 4 Argon (High) | 50.5 | 116,368 | 48,067 | 68,301 | 59% | 4.3 | $7.062 | Google AI Pro via Antigravity |
| Muse Ember (Max) | 36.1 | 84,482 | 32,314 | 52,167 | 62% | 4.3 | $0.136 | Plan access unverified |
| Claude Sonnet 5.5 (Xhigh, Default Fallback) | 49.9 | 122,205 | 43,206 | 78,999 | 65% | 4.1 | $4.092 | Claude sub |
| Qwen4 Max | 42.8 | 104,940 | 36,025 | 68,914 | 66% | 4.1 | $3.268 | Plan access unverified |
| Grok 4.7 (High) | 35.2 | 89,127 | 30,944 | 58,183 | 65% | 3.9 | $6.184 | API only |
| Claude Fable 5.2 (Xhigh, Default Fallback) | 62.2 | 161,944 | 55,588 | 106,356 | 66% | 3.8 | $14.829 | Claude sub |
| Muse Spark Open (Xhigh) | 24.9 | 66,440 | 34,144 | 32,296 | 49% | 3.7 | $1.766 | Plan access unverified |
| GPT-6 Luna (Max) | 27.9 | 75,296 | 17,734 | 57,562 | 76% | 3.7 | $0.152 | ChatGPT sub |
| Gemini 4 Hydrogen (Xhigh) | 54.1 | 154,406 | 57,504 | 96,902 | 63% | 3.5 | $3.160 | Google AI Pro via Antigravity |
| Claude Opus 5.5 (Max, Default Fallback) | 59.1 | 173,313 | 52,853 | 120,460 | 70% | 3.4 | $10.036 | Claude sub |
| Claude Haiku 5.5 (High) | 30.0 | 88,064 | 30,535 | 57,529 | 65% | 3.4 | $0.159 | Claude sub |
| Grok 4.7 (Xhigh) | 35.4 | 104,531 | 35,090 | 69,441 | 66% | 3.4 | $7.771 | API only |
| Gemma 4 E4B (Reasoning) | 4.8 | 16,185 | 6,100 | 10,085 | 62% | 3.0 | - | Plan access unverified |
| DeepSeek V4 Pro 0813 (High) | 20.8 | 70,314 | 25,342 | 44,972 | 64% | 3.0 | $0.849 | API only |
| DeepSeek V4.1 Flash 1017 (Non-reasoning) | 18.5 | 65,358 | 65,358 | 0 | 0% | 2.8 | $0.425 | Plan access unverified |
| GLM-5.3 (Max) | 31.6 | 118,987 | 34,211 | 84,776 | 71% | 2.7 | $5.009 | GLM plan |
| DeepSeek V4.1 Flash 1017 (High) | 28.7 | 110,430 | 35,583 | 74,847 | 68% | 2.6 | $0.456 | Plan access unverified |
| Claude Haiku 5.5 (Xhigh) | 34.6 | 136,177 | 38,916 | 97,261 | 71% | 2.5 | $0.248 | Claude sub |
| Muse Glimmer (High) | 6.3 | 26,067 | 11,658 | 14,409 | 55% | 2.4 | $0.149 | Plan access unverified |
| Claude Fable 5.2 (Max, Default Fallback) | 64.8 | 273,776 | 81,075 | 192,701 | 70% | 2.4 | $26.539 | Claude sub |
| DeepSeek V4 Pro 0813 (Max) | 23.1 | 98,733 | 38,024 | 60,709 | 61% | 2.3 | $1.769 | API only |
| DeepSeek V4.1 Flash 1017 (Max) | 32.4 | 138,962 | 48,347 | 90,615 | 65% | 2.3 | $0.602 | Plan access unverified |
| Qwen3.8 27B (Non-reasoning) | 10.0 | 44,867 | 44,867 | 0 | 0% | 2.2 | $4.629 | Plan access unverified |
| MiniMax-M3.1-Flash | 29.1 | 138,378 | 35,265 | 103,113 | 75% | 2.1 | $0.492 | Plan access unverified |
| MiniMax-M3 | 19.0 | 91,939 | 45,500 | 46,439 | 51% | 2.1 | $1.291 | API only |
| GLM-5.3-Flash (Max) | 27.7 | 134,205 | 31,620 | 102,585 | 76% | 2.1 | $0.583 | Plan access unverified |
| Qwen3.8 27B (Medium) | 17.5 | 88,431 | 29,742 | 58,688 | 66% | 2.0 | $2.508 | Plan access unverified |
| Qwen3.8 27B (Low) | 15.7 | 80,176 | 29,653 | 50,523 | 63% | 2.0 | $1.906 | Plan access unverified |
| Qwen3.8-Flash-Next | 28.5 | 147,911 | 50,491 | 97,421 | 66% | 1.9 | $0.572 | Plan access unverified |
| Claude Sonnet 5.5 (Max, Default Fallback) | 54.7 | 285,387 | 79,025 | 206,362 | 72% | 1.9 | $10.021 | Claude sub |
| Qwen3.8 27B (Xhigh) | 20.1 | 110,016 | 37,479 | 72,537 | 66% | 1.8 | $3.532 | Plan access unverified |
| DeepSeek V4 Pro 0813 (Non-reasoning) | 12.6 | 71,588 | 71,588 | 0 | 0% | 1.8 | $0.977 | API only |
| Claude Haiku 5.5 (Max) | 36.5 | 225,966 | 53,151 | 172,814 | 76% | 1.6 | $0.411 | Claude sub |
| Gemma 4 26B A4B (Reasoning) | 4.0 | 113,920 | 34,325 | 79,595 | 70% | 0.4 | $0.158 | Plan access unverified |

## what a subscription actually buys

`tasks/week` converts each plan's own quota unit into Index tasks using the measured token profile of the model that plan actually serves. An Index task is a heavy agentic job - roughly a million input tokens, mostly cached, against 20-45k of output - so figures in the tens to low hundreds per week are the expected shape. Alibaba meters model calls rather than tokens and cannot be derived this way.

Read the `ratio` column as a lie detector rather than a discount. It is what the plan charges per task against what the same model costs on its own API. Three to ten times cheaper is the normal range for buying capacity in bulk. Moonshot's 60x is not a bargain, it is a signal that the community token estimate behind it is too generous - Moonshot publishes no quota at all, so that row rests on reverse engineering. Z.ai is the only vendor here that documents its own meter.

The two western plans are new and asymmetric. OpenAI publishes its meter in full - Codex bills credits per token at a per-model rate that is exactly 25 credits per dollar of list API price - but not the size of the included allowance, which is derived here from one Pro 20x telemetry report and cross-checks against OpenAI's own message bands. Treat the resulting 19-47x ratios with the suspicion this column is for: either those plans are subsidised far past the normal range, or the derived allowance is too generous. Anthropic publishes no quota in any unit for Pro or Max, and bills overage at plain API rates rather than through an invertible credit, so the Claude rows carry no tasks/week rather than a guess.

Two assumptions worth knowing. Plans quoted per five-hour window are converted at fifteen windows a week, which is a working week rather than the theoretical maximum of about thirty-three. And Z.ai weights output at 24 credits a token against 1.7 for cached input, so its advertised 43-87M tokens a week on Lite only holds while output stays near one to two percent of all tokens; measured Index tasks land at two to seven percent, which is why the derived figure sits below the advertised one. See `research/subscriptions.md` for sourcing and `plans.py` for the arithmetic.

| plan | $/mo | meter | tasks/week | plan $/task | same model on API | ratio | confidence |
|---|---|---|---|---|---|---|---|
| ChatGPT Plus | $20 | credits-openai | 53 | $0.086 | $2.074 | 24x | meter official; allowance derived, one report contradicts it |
| ChatGPT Pro 5x | $100 | credits-openai | 270 | $0.086 | $2.074 | 24x | meter official; allowance derived, one report contradicts it |
| ChatGPT Pro 20x | $200 | credits-openai | 1,100 | $0.043 | $2.074 | 48x | meter official; allowance derived, one report contradicts it |
| ChatGPT Business | $25 | credits-openai | 53 | $0.108 | $2.074 | 19x | meter official; allowance assumed equal to Plus, same caveat |
| Claude Max 5x | $100 | undisclosed | - | - | $3.465 | - | no quota published in any unit; not derivable |
| Claude Max 20x | $200 | undisclosed | - | - | $3.465 | - | no quota published in any unit; not derivable |
| Google AI Pro | - | undisclosed | - | - | - | - | Antigravity model list and AI Pro quota panel, 19 Nov 2026 |
| GLM Coding Lite | $18 | credits | 3 | $1.313 | $5.009 | 4x | quota official, price secondary |
| GLM Coding Pro | $80 | credits | 19 | $0.973 | $5.009 | 5x | quota official, price secondary |
| GLM Coding Max | $168 | credits | 44 | $0.876 | $5.009 | 6x | quota official, price secondary |
| Token Plan Plus | $20 | tokens | 23 | $0.204 | $1.291 | 6x | secondary only; minimax's own docs url 404s |
| Token Plan Max | $50 | tokens | 70 | $0.165 | $1.291 | 8x | secondary only |
| Kimi Moderato | $19 | tokens | - | - | - | - | quota is community reverse-engineering, not published |
| Kimi Allegretto | $39 | tokens | - | - | - | - | quota is community reverse-engineering |
| Qwen Coding Plan Pro | $50 | requests | - | - | - | - | fully documented by alibaba |

Superseded and out-of-scope models are not listed here. They are in `picker.html`, behind the tier filter.
