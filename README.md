# Fastest Bulk IBAN Checksum Validator

![bounty](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)
![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/Unicatsolana/iban-689658c9-e1imp2/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/Unicatsolana/iban-689658c9-e1imp2/reward.svg)

`main.ts` (Node 22) reads the single file in `/input`, validates each line as an IBAN in one byte scan, and writes `CC VALID` / `CC INVALID` lines to `/output`. Spaces are skipped and lowercase folded inline; the mod-97 remainder folds the body as it streams, then the saved four head characters.

Entry for the [make.fun bounty](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9).
