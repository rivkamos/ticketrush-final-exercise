# Code Review: noa/refund

## Verdict: NOT ready to merge

## What I checked
- Ran `node tests/run.js` on branch noa/refund: 3 passed, 4 failed.

## Bug: service fee is refunded (js/refund.js)
- The comment says: 90% of the ticket price, service fee is NOT refunded.
- The code: `qty * (TICKET_PRICE + SERVICE_FEE) * REFUND_RATE` - includes the fee.
- Result: calcRefund(1) = 325.8 instead of 315, calcRefund(2) = 651.6 instead of 630.
- Noa's own tests (tests/refund.test.js) fail because of this.
- Suggested fix: `return qty * TICKET_PRICE * REFUND_RATE;`

## Not Noa's fault
- format.test.js fails (shows 0.00) because the branch started before the
  price-format hotfix on main. Merging the latest main will fix it.

## Recommendation
Fix calcRefund, update from main, re-run tests (all must pass), then request review again.
Do not merge to main yet.
