# Code Review: noa/refund

**Verdict: Changes requested - do not merge yet.**

## Bug: service fee is refunded
`js/refund.js` refunds 90% of (ticket price + service fee).
The requirement (and the comment in the code) says only 90% of the ticket
price is refunded, and the service fee is NOT refunded.

- 1 ticket: expected 315 (0.9 x 350), got 325.8 (0.9 x 362)
- 2 tickets: expected 630, got 651.6

The branch's own tests (`tests/refund.test.js`) fail on this.
Suggested fix: `qty * TICKET_PRICE * 0.9` (no SERVICE_FEE).

## Branch is behind main
`format.test.js` fails (prices show 0.00). This is not caused by this branch:
it was fixed on `main` (revert of "perf: faster price formatting").
Please merge `main` into `noa/refund`.

## Test results
`node tests/run.js`: 3 passed, 4 failed.
Please re-run the tests and request review again after the fix.
