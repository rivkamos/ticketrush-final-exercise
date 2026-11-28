# Review: noa/refund

**Verdict: NOT approved - do not merge yet.**

## What I found
- `node tests/run.js`: refund tests FAIL (expected 315, got 325.8; expected 630, got 651.6).
- Bug in `js/refund.js` → `calcRefund`: it refunds 90% of (TICKET_PRICE + SERVICE_FEE),
  but the comment and the tests say the service fee is NOT refunded.
- Fix: `return qty * TICKET_PRICE * REFUND_RATE;`

## Note
- The 2 failing format tests are the old ₪0.00 bug from main (already fixed in hotfix/price), not related to this branch.