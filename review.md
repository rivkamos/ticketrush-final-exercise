# Code Review – noa/refund

## Review result: Changes requested

Test results: 3 passed, 4 failed.

## Refund calculation bug

File: js/refund.js, line 8.

The calcRefund function incorrectly includes
SERVICE_FEE in the refund calculation.

The requirement is to refund 90% of the ticket
price only, without the service fee.

Expected refund for 1 ticket: 315.
Actual refund: 325.8.

Expected refund for 2 tickets: 630.
Actual refund: 651.6.

Suggested fix:
return qty * TICKET_PRICE * REFUND_RATE;

The two formatting test failures are caused by
a pre-existing price formatting bug, unrelated
to the refund feature.

Do not merge until the refund bug is fixed
and all tests pass.