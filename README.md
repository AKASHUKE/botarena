# BotArena — a replayable duel arena

[![make.fun · u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/AKASHUKE/botarena/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/AKASHUKE/botarena/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)


Entry for make.fun bounty `u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b`
("Build BotArena: a replayable duel arena", $28 to 1st place, closes 2026-12-28T00:00Z).
Verified free to enter (`fee show`: no entry fee) before submitting; no fee was paid.

## The game
Sealed-bid delivery duels between deterministic bots, entirely offline in one static page.

- Each leg has **30 orders**; an order needs **1–5 capacity** and pays at most **8–28¢**.
- Each bot starts a leg with **24 capacity**. Both see the order size, its price cap and their
  own remaining capacity, then secretly bid an integer price or pass.
- A bid is valid iff **cost (3¢/capacity) < bid ≤ cap** and the bot has the capacity.
  **Lowest valid bid wins**; ties go to the fixed seat priority (Seat 0). The winner spends the
  capacity and earns **bid − cost**.
- The same order sequence is replayed with **seats swapped**; higher total score wins the duel,
  equal totals draw. Same seed + same bots ⇒ byte-identical log (short FNV-1a hash shown in UI).

## Five screens
1. **Arena** — pick bot A/B and a seed; play / pause / step forward / step back through both
   legs, seeing both bids, the winner, capacity and score after every order.
2. **Replay** — open any duel from its seed and step through it with a plain-language
   win/loss reason per order; seed and log hash stay readable.
3. **Leaderboard** — round-robin of all built-in bots (3 seeds per pair, both seats in every
   duel), W/D/L, points 3/1/0 and average score, plus a head-to-head matrix.
4. **Version comparison** — version X vs Y against the same 3 opponents on the same seeds:
   record/score difference and the list of orders whose outcome changed.
5. **Developer** — the bot interface (`function(state) -> integer cents | null`, visible state
   only) and full duel-log JSON export/import with hash verification.

Built-in bots: **Sprint** (cost+1 volume), **Marge v1** (fat margin or pass), **Marge v2**
(tuned margin, spends spare capacity late), **Taktik** (adaptive undercutting of revealed
winning prices), **Zufall-fix** (seeded pseudo-random). Capacity is the real currency: Sprint
wins everything early, runs dry, and Marge harvests the rest — watch it in the Arena.

## Run
Open `game/index.html` in a desktop browser. No network requests, no dependencies.
Deep links: `game/index.html?screen=replay&seed=botarena-42&step=23`.

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to `/output`
(or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the vendored make.fun library:
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

## Layout
- `main.ts` — Node 22 entry at repo root
- `game/index.html` — the whole static app (engine + UI, deterministic, offline)
- `screenshots/` — arena, replay, leaderboard, version comparison
- `vendor/makefun-game.ts` — vendored make.fun dossier library, unchanged
- License: MIT (see LICENSE)
