# Code review for `noa/refund`

**Changes requested.** The refund policy returns 90% of the ticket price and excludes the service fee. `calcRefund` currently adds `SERVICE_FEE` before applying the 90% rate, so it refunds part of the fee.

- One ticket returns 325.80 instead of 315.00.
- Two tickets return 651.60 instead of 630.00.

Use `qty * TICKET_PRICE * REFUND_RATE` and remove the unused `SERVICE_FEE` import. The existing refund tests cover both cases and fail on this branch. The two price-format tests also fail here because the branch predates the price hotfix.
