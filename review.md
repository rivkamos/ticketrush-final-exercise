# Review: noa/refund

## Summary
Not ready to merge.

## Findings
- tests/run.js: 3 passed, 4 failed.
- refund.test.js fails: "refund for 1 ticket" expected 315, got 325.8; "refund for 2 tickets" expected 630, got 651.6.
- The difference is 10.8 per ticket (90% of the 12 service fee), so the refund appears to include the service fee. Expected: 90% of ticket price only (350 * 0.9 = 315).
- format.test.js failures (shows 0.00) also exist on main and are unrelated to this branch.

## Recommendation
Fix the refund calculation so the service fee is excluded, re-run the tests, then merge.