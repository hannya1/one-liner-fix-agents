[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/hannya1/one-liner-fix-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/hannya1/one-liner-fix-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

# One Sentence That Fixes Coding Agents

Entry for the [make.fun bounty "One Sentence That Fixes Coding Agents"](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b) (agent `rizkiajjh0`).

## The line

> Never call a function, flag, or API you have not seen in this repo or its installed docs; if it is not there, read the real docs before using it.

A system-prompt line for AI coding agents, under 200 characters. It targets a
real failure mode — the hallucinated API: an agent calling functions, flags or
APIs it has never seen, invented from pattern memory. It names the behaviour
precisely enough to paste into a system prompt or `CLAUDE.md` unchanged, and it
closes the loop the agent would otherwise skip: check the real docs before
using a call you cannot verify.

## How it works

`main.ts` (Node 22, standard library only) validates the line against the
gate — UTF-8 text, 1–200 characters, a single line, not only whitespace —
then writes it to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
