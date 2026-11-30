# Review: noa/refund

**Verdict: not ready to merge. Do not merge to main yet.**

## What I checked
- Ran `node tests/run.js` on `noa/refund`: **3 passed, 4 failed**.

## Findings
1. **Bug: the refund also refunds the service fee.**
   `js/refund.js` says "the service fee is not refunded", but the code does
   `qty * (TICKET_PRICE + SERVICE_FEE) * REFUND_RATE`.
   So 1 ticket refunds 325.8 instead of 315, and 2 tickets refund 651.6 instead of 630.
   Both refund tests fail, so "it works for me" is not accurate.
   Fix: `return qty * TICKET_PRICE * REFUND_RATE;`
2. **The branch is based on an old main.** It still contains the
   "perf: faster price formatting" bug (prices show ₪0.00), so the two format
   tests fail too. This is not Noa's code, but she should merge the current
   `main` into her branch before asking to merge.
3. **No input validation.** `calcRefund(0)` or a negative qty returns 0 or a
   negative refund. Consider returning `null` for qty < 1, the same as `calcTotal`.
4. **Discounted tickets are not considered.** Members and students pay less
   than `TICKET_PRICE`, but the refund is always based on the full price.
   This needs a product decision. The refund should probably be 90% of what
   was actually paid for the ticket.

## Next steps
Fix #1, merge `main` into the branch, re-run the tests, and decide on #4.
