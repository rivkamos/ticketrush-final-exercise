# Review: noa/refund
Not ready to merge.
- Bug: calcRefund refunds 90% of (TICKET_PRICE + SERVICE_FEE), so the service fee is refunded too.
- The code comment and tests say the service fee is not refunded (1 ticket should be 315, got 325.8).
- Fix: qty * TICKET_PRICE * REFUND_RATE.
- tests/refund.test.js fails (2 tests).