# Review: noa/refund

**Verdict: Changes requested – do not merge yet.**

## What I checked
- Ran `node tests/run.js` on the branch.
- Reviewed the diff: `js/refund.js`, `tests/refund.test.js`.

## Found
- Both refund tests fail: 1 ticket → expected 315, got 325.8; 2 tickets → expected 630, got 651.6.
- Cause: the 90% refund is calculated on ticket price **plus service fee** (362 × 0.9).
  The service fee should not be refunded – refund only 90% of `TICKET_PRICE` (350 × 0.9 = 315).

## Note
- The 2 `format` test failures are not from this branch: it is based on an older `main`
  without the price-display fix. Rebase onto/merge latest `main` before merging.