[![make.fun · u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310](https://make.fun/badge/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310/stevewhy404/fastest-digit-counter-node22/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310/stevewhy404/fastest-digit-counter-node22/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310)

# Fastest Digit Counter in Node 22

Counts each ASCII digit 0–9 in a text file, as fast as possible.

`main.ts` reads the text from `/input/<id>.in` and writes exactly ten
`digit count` lines to `/output/<id>.out` — one line per digit 0–9 in
order, LF-terminated, digits that do not occur included with count 0.

Only the ten ASCII digits (bytes 48–57) count; digits of other writing
systems are ignored. The program works on the raw `Buffer` with a
256-entry lookup table, so the inner scan is a single branchless pass
with no regex, no string work, and no per-character method calls.
