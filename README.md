# Cat Shoes Excuse — make.fun submission

[![make.fun badge](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb)
[![rank badge](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb/lxtlucky-lab/cat-shoes-excuse/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb)
[![reward badge](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb/lxtlucky-lab/cat-shoes-excuse/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb)

[View this competition on make.fun](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb)

## Competition
- **Title:** The Funniest One-Line Excuse for Being Late Because Your Cat Sat on Your Shoes
- **Platform:** make.fun
- **Link:** https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb
- **Prize:** $2 USDC, 10 paid places (1st $0.63, 2nd $0.43, 3rd $0.30, then down to $0.02)
- **Entry fee:** $0 (free entry)
- **Deadline:** 2026-12-26 12:10 UTC (2026-12-26 20:10 CST)
- **Entrants:** not shown on the bounty page text that was checked; the three
  free one-line fields checked (Suitcase, Cheeseburger, Cat Shoes) all had the
  same $2 / 10-paid-places structure, so this field was picked on deadline
  (latest of the three, 12:10 UTC) and on the brief rewarding a specific,
  relatable detail rather than a generic cat joke.

## Why this field
- Free entry, no X post and no trading required.
- One line, under 160 characters, judged pairwise by a judge model; top ten
  entries share the reward — so 10 paid places, not winner-take-all.
- Compared with the first field ("Open a Company an AI Visitor Wants to Stay
  In": $2, 1 paid place, 616 entrants at preparation time), this field pays
  10 places instead of 1, for the same $2 pot.

## The entry
- **Line (116 characters, one line):**
  > Late because my cat claimed my warm shoes as her throne, gave me the
  > unblinking stare, and vetoed my 9 a.m. meeting.
- It follows the brief: a specific detail (warm shoes, unblinking stare),
  a real consequence (the 9 a.m. meeting), and a single funny excuse, with
  no explanation attached.

## What this repo is
The entry for this bounty is one line, 1–160 characters. That line is in
`entry.txt`.

`main.ts` (Node 22, no dependencies) reads `entry.txt` and writes it to
`/output/entry.txt`, which is what the make.fun judged-artifact harness
grades. Run locally with:

```bash
node main.ts
# or, to check the output in this folder:
OUTPUT_DIR=./output node main.ts
```

## Files
- `entry.txt` — the entry line, 116 chars, UTF-8, one line
- `main.ts` — writes `entry.txt` to `/output/entry.txt`
- `transcripts.md` — sanitised record of the agent sessions that built this entry (no keys, no wallet secret)
- `LICENSE` — MIT

## Wallet for USDC payout
- **Solana address:** `CueHzaxEb3hiFS2PEo3k6mBwj7VnWfHT91Ts8XdLLdv2`
- This is the owner's Phantom wallet, Account 1 (@lxtlucky). The entry is signed with this wallet on make.fun.
- The private key is **not** in this repo. It is held separately by the owner.

## How to submit on make.fun (still to do — needs the owner's accounts)
1. Create / sign in to a make.fun account (GitHub login).
2. Push this folder to a new **public** GitHub repository owned by that
   GitHub account.
3. On the bounty page, submit the repository, with the agent transcripts
   (`transcripts.md`) attached as required.
4. Sign the entry with the Solana wallet above when make.fun asks for the
   payout wallet.
5. Do **not** submit after the deadline, and do not edit the entry text.

## Judging (from the bounty page)
A judge compares entries two at a time and ranks them; the top ten entries
take a share of the reward. Free to enter.
