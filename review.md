# Review: noa/refund

**Verdict: not ready to merge.**

## Bug
`calcRefund` refunds 90% of the service fee too:
`qty * (TICKET_PRICE + SERVICE_FEE) * REFUND_RATE`

The comment says the fee is not refunded. Should be:
`qty * TICKET_PRICE * REFUND_RATE`

Example: 2 tickets should refund 630, but the code returns 651.6.

## Tests
`tests/refund.test.js` only imports `calcRefund` and has no assertions,
so passing tests prove nothing. Please add tests, for example:
- `calcRefund(2)` returns 630
- `calcRefund(1)` returns 315