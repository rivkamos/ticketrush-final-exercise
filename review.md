# Review: noa/refund

## Verdict
Do NOT merge yet. 2 of 7 tests fail (refund for 1 ticket: expected 315 but got 325.8; refund for 2 tickets: expected 630 but got 651.6).

## Finding
In js/refund.js, calcRefund computes qty * (TICKET_PRICE + SERVICE_FEE) * REFUND_RATE.
This refunds 90% of the service fee too, although the comment in the file and the tests say the service fee is not refunded.

## Suggested fix
Change the calculation to: qty * TICKET_PRICE * REFUND_RATE
1 ticket: 350 * 0.9 = 315. 2 tickets: 700 * 0.9 = 630.

## Other notes
- The tests are correct and match the intended behavior.
- Only js/refund.js and tests/refund.test.js were changed.
- Not merged into main. Please fix and re-run node tests/run.js before merging.
