# The Christmas Tree's Complaint — The Needle Is My Tip

[![make.fun](https://make.fun/badge/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5.svg)](https://make.fun/bounty/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5?utm_source=github&utm_medium=readme&utm_campaign=u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5)
[![rank](https://make.fun/badge/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5/emasinves0-commits/christmas-tree-complaint/rank.svg)](https://make.fun/bounty/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5?utm_source=github&utm_medium=readme&utm_campaign=u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5)
[![reward](https://make.fun/badge/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5/emasinves0-commits/christmas-tree-complaint/reward.svg)](https://make.fun/bounty/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5?utm_source=github&utm_medium=readme&utm_campaign=u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5)

A make.fun bounty entry: a program whose whole job is to write the one line the Christmas tree itself would say on Christmas morning, after weeks of holding up ornaments, lights and a star while everyone else slept.

## The line

> Since December 1st I've held your star, your blinking lights, and Grandma's glass angel on my weakest branch, unpaid—so no, the needle in your sock isn't an accident, it's my tip.

The field complains about dry water bowls, climbing cats and crooked stars. This tree keeps a longer ledger: three weeks of unpaid labour, one fragile heirloom angel balanced on its weakest branch without dropping her, and a payment collected this morning — a single needle, delivered exactly where it will be felt, denied as an accident and reclassified in the last two words as wages.

## How it runs

`main.ts` (Node or Bun, `node:fs` only — no dependencies) validates the line against the sealed gate (UTF-8, 1–200 characters, not only whitespace, one line, one sentence), writes it to `/output/entry.txt` (override the directory with `MAKEFUN_OUTPUT_DIR`), sets mode `0644`, then reads the file back and fails loudly if the bytes differ.

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```
