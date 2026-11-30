# Review: noa/refund

**Verdict: not ready to merge.**

- `node tests/run.js`: refund tests fail (1 ticket: expected 315, got 325.8; 2 tickets: expected 630, got 651.6).
- Cause: the refund is calculated as 90% of (ticket price + service fee). The service fee (12) must not be refunded; refund should be 90% of TICKET_PRICE only, times qty.
- Fix: compute `qty * TICKET_PRICE * 0.9` (without SERVICE_FEE), then re-run tests.
- Note: format.test.js failures come from the ₪0 bug on main, not from this branch.