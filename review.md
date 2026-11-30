# Review: noa/refund – NOT ready to merge

## Result
Changes requested. `node tests/run.js` fails: 2 refund tests fail (plus 2 format tests that come from the old `main` base, already fixed on `main`).

## The bug
`calcRefund` in `js/refund.js` refunds the **service fee** too:

    qty * (TICKET_PRICE + SERVICE_FEE) * REFUND_RATE   // 1 ticket -> 325.8

But the file's own comment (and the tests) say the customer gets back 90% of the **ticket price only** and the service fee (SERVICE_FEE) is not refunded.

## Fix
    qty * TICKET_PRICE * REFUND_RATE                   // 1 ticket -> 315, 2 tickets -> 630

## Notes
- "Works on my machine" is not enough: the tests on this branch fail.
- Consider whether the refund should use the price the customer actually paid (member/student discount) once early access is merged.
- Do not merge into `main` until the fix is in and all tests pass.
