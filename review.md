# Review: noa/refund

**Verdict: Not ready to merge** ❌

## What I checked
- Ran `node tests/run.js`: 3 passed, 4 failed.
- Read the diff against main (`git diff main...HEAD`).

## Bug found
`js/refund.js` refunds the service fee too:
`qty * (TICKET_PRICE + SERVICE_FEE) * REFUND_RATE` returns 325.8 per ticket.

According to the file's own comment, the service fee is not refundable.
Should be: `qty * TICKET_PRICE * REFUND_RATE` = 315 per ticket.
Both refund tests fail (expected 315 / 630, got 325.8 / 651.6).

## Other notes
- The `format.js` test failures (₪0.00) are not Noa's fault. Her branch is
  based on main before the price hotfix. She should merge `main` into her branch.

## Recommendation
Fix the refund formula, merge main, re-run tests, then request review again.