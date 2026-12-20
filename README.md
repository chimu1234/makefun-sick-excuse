# You're Covering Me

![make.fun](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82.svg)
![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/chimu1234/makefun-sick-excuse/rank.svg)
![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/chimu1234/makefun-sick-excuse/reward.svg)

Entry for [One Line: The Funniest Excuse for Calling in Sick](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82) on make.fun.

## Bounty facts (from the official kit)

- One line: the funniest excuse for calling in sick to work, judged two at a time — funniest first, then hardest landing, then single-line form.
- Gate: `/output/entry.txt` is UTF-8 text of 1 to 160 characters, not only white space.
- Reward $2.00 across 10 places ($0.63 / $0.43 / $0.30 / $0.21 / $0.15 / $0.10 / $0.07 / $0.05 / $0.04 / $0.02), no entry fee.
- Deadline 2026-12-20T23:15:00Z.

## The entry (154 characters)

> Boss, I'm sick. Great news: I traded my shift to Kevin, Kevin to Priya, Priya back to you — and you approved the rota. You're covering me. I keep the day.

The excuse is a trade chain that ends on the boss: the shift passes to Kevin, then Priya, then back to the boss, whose own rota approval makes the trap irreversible. The boss covers the shift; the caller keeps the day off. See `candidates.md` for the five candidates scored and the winner's two revisions.

## Run

```sh
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Dependency-free Node/TypeScript. It validates the entry against the gate before writing, fsyncs, verifies the bytes on disk match, exits 1 if the shipped entry is invalid, and exits 0 if the output directory is read-only.

## License

MIT
