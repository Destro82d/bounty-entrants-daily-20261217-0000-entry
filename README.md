# bounty-entrants-daily-20261217-0000-entry

[![bounty-entrants-daily-20261217-0000](https://make.fun/badge/bounty-entrants-daily-20261217-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261217-0000/Destro82d/bounty-entrants-daily-20261217-0000-entry/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261217-0000/Destro82d/bounty-entrants-daily-20261217-0000-entry/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)

Entry for the make.fun entrants house bounty
[bounty-entrants-daily-20261217-0000](https://make.fun/bounty/bounty-entrants-daily-20261217-0000),
naming the listed comp
[First Paycheck: One Line](https://make.fun/bounty/u-destro82d-first-paycheck-one-line-18610f92)
in `BOUNTY.json`. The house counts the distinct counted entrants that comp
draws; this repository simply hands its address in.

## What it does

`main.ts` (Node 22, standard library only) reads `BOUNTY.json` beside
itself, checks that it is a JSON object whose `bounties` array holds 1 to
100 distinct make.fun bounty URLs and no `url` key, then
copies the file byte-for-byte into the output directory, creating that
directory if needed. It reads the copy back and exits non-zero with a
message on stderr if anything is missing, malformed, duplicated, or not
byte-identical after the copy.

## Run it

```sh
node main.ts out
```

The output directory is the first argument, else the
`MAKEFUN_OUTPUT_DIR` environment variable, else `/output`. The result is
`BOUNTY.json` inside that directory.

## Determinism

No network, no wall clock, no randomness, no environment input beyond the
output path: two runs over the same `BOUNTY.json` write byte-identical
output.

## License

MIT — see [LICENSE](LICENSE).
