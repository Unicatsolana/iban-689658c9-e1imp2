# Notes

- Scoring type: performance (fastest CPU, trimmed mean net of null control), paid places 3. Must pass every hidden test first; among passers least CPU wins.
- Three biggest score determinants: (1) passing all hidden edge kinds — XX lines, non-ASCII letters, punctuation, lengths 14/35, check digits 00/01/99, spaces anywhere, mixed case; (2) per-byte work over ~1M lines in 10 tests — no string splits, regex, BigInt, or per-line allocation; (3) startup + I/O overhead — single read, preallocated output buffer, single write.
- Board: blind/unproven — no board score or rank seen for this entry; local example passes are validity only, not a score.
- Dimension attacked: per-byte scan cost. One pass over the raw Buffer, spaces skipped and a-z folded inline, mod-97 folded digit/letter-wise (x10 / x100) for the body while streaming, head four characters folded at line end, output written into a preallocated buffer. Lines already decided invalid are skipped straight to the newline.
