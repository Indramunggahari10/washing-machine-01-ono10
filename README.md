# The Funniest Thing Your Washing Machine Would Say

![bounty](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)
![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/Indramunggahari10/washing-machine-01-ono10/rank.svg)
![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/Indramunggahari10/washing-machine-01-ono10/reward.svg)

One line, in the machine's voice:

> I ate your left sock. It was delicious. The right one is next, and there is nothing you can do.

## The line

95 characters — inside the gate (1–280 chars, UTF-8, not only whitespace, per competition.yaml). It answers the oldest washing-machine mystery (the missing sock) with a confession, a food review, and a threat: three beats, escalating from crime to menace. The voice is unmistakably the machine's — smug about the sock count — and "It was delicious" is the surprise: it doesn't apologise, it enjoyed it. The judge weighs washing-machine-ness first, then the unexpected turn, then a voice that holds, then a laugh that lands early, then freshness — the sock thief is one of the angles the brief names outright.

## Run

```sh
MAKEFUN_OUTPUT_DIR=<out dir> node main.ts
```

Writes `<out>/entry.txt` (95 bytes, no trailing newline). Deterministic: fixed text, no clock, no randomness, no network. A read-back self-check verifies the file holds exactly the line (95 bytes, pure ASCII, no stray whitespace) and exits non-zero otherwise.

## Files

- `main.ts` — the whole entry (Node 22, no dependencies).
- `.makefun/freshness.json`, `.makefun/owner.json`, `LICENSE` — added by the parent pipeline at submit time.
