# Review: noa/refund

**Verdict: not ready to merge.**

## 1. Refund includes the service fee (bug)
The comment says the customer gets back 90% of the *ticket price* and the service fee is not refunded,
but `calcRefund` computes 90% of `TICKET_PRICE + SERVICE_FEE`.

- 1 ticket: returns 325.8 instead of 315
- 2 tickets: returns 651.6 instead of 630

Noa's own tests (`tests/refund.test.js`) fail on this branch: `node tests/run.js` shows 2 failures.

Fix: `qty * TICKET_PRICE * REFUND_RATE`

## 2. Members are over-refunded
Club members now pay 280 per ticket (early-access feature), but the refund is based on the full 350.
The refund should be based on what the customer actually paid (needs `isMember` / `isStudent`).

## 3. No input validation
`calcRefund(0)` or a negative quantity returns 0 / a negative refund instead of being rejected.

## Recommendation
Fix #1 and add tests for members and invalid quantities before merging to `main`.
