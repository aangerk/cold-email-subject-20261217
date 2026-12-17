# The Cold-Email Subject Line Formula

[![make.fun · u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68](https://make.fun/badge/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68/aangerk/cold-email-subject-20261217/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68/aangerk/cold-email-subject-20261217/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68)

One line: a reusable fill-in cold-email subject-line formula plus one
filled example, under 40 words in total. See the bounty:
https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68

## The entry (185 characters, 24 words)

> Formula: [Name], [Company]'s [visible friction], costing [loss] — worth [time] minutes?
> Example: Maya, Northwind's checkout asks for email twice, costing guest sales — worth 12 minutes?

## Why this formula

- **Practical first:** the example reads like a real subject line a busy
  stranger can judge at a glance — a named person, one concrete annoyance
  in their own checkout, and a small, honest time ask. No exclamation
  marks, no "FREE", no vague praise, nothing that reads as spam.
- **Specific by construction:** the slots force research before sending.
  `[visible friction]` must be something anyone can see on the
  recipient's own site or product, and `[loss]` must name what that
  friction is already costing them — a sender cannot fill either slot
  with a generic claim, so every reuse stays concrete.
- **Reusable without rewriting:** five obvious slots — name, company,
  visible friction, loss, time — work for another recipient, another
  offer and another sender. A SaaS, agency or freelancer team can refill
  the same skeleton (a slow pricing page costing trials, a broken booking
  form costing appointments) without touching the fixed words.
- **The example follows the formula exactly:** Maya fills `[Name]`,
  Northwind fills `[Company]`, "checkout asks for email twice" fills
  `[visible friction]`, "guest sales" fills `[loss]`, and 12 fills
  `[time]` — same grammar, same closing question, no extra claims.
- **Low-friction close:** "worth 12 minutes?" asks for a small, bounded
  slice of attention instead of a meeting, a demo or a reply essay,
  which is the ask a cold stranger is most likely to accept.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no network,
no randomness, no clock — fully deterministic, with a self-check that the
entry is 1–279 characters (186 with the trailing newline, inside the
1–280 gate), fewer than 40 words, exactly two lines (formula + example),
that all five fill-in slots are present, that the filled example follows
the formula, and that no spam gimmicks appear.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 185 characters (186 with the trailing newline, 190 bytes
  UTF-8), 24 words — inside the 1–280 character gate and the
  fewer-than-40-words rule.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
