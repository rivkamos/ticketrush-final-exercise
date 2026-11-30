# Review: noa/refund

## Verdict: NOT ready to merge

## Tests
`node tests/run.js` -> 3 passed, 4 failed

## Findings
1. Refund calculation is wrong (blocking).
   Noa's own tests fail:
   - 1 ticket: expected 315, got 325.8
   - 2 tickets: expected 630, got 651.6
   315 = 90% of the ticket price (350). 325.8 = 90% of 362,
   so the code refunds the service fee (12) too.
   The fee should be excluded from the refund.

2. format.test.js fails (not Noa's bug).
   The branch was created before the price-format hotfix
   reached main. Rebase/merge main before merging.

## Requested changes
- Exclude SERVICE_FEE from the refund calculation.
- Update the branch from main and re-run tests until all pass.