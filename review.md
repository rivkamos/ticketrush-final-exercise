# Review: noa/refund

**Status: Not approved - do not merge.**

## Findings
- `calcRefund` refunds the service fee: `qty * (TICKET_PRICE + SERVICE_FEE) * REFUND_RATE`.
- The file's own comment and the requirement say the service fee is NOT refunded.
- `node tests/run.js`: the 2 refund tests fail (1 ticket: expected 315, got 325.8; 2 tickets: expected 630, got 651.6).

## Required fix
`return qty * TICKET_PRICE * REFUND_RATE;`