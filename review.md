# Review: noa/refund

**Verdict: not ready to merge (changes requested).**

## What I did
Opened noa/refund in its own worktree and ran `node tests/run.js`: 3 passed, 4 failed.

## Findings
1. **Bug in `calcRefund` (js/refund.js):** the refund includes the service fee:
   `qty * (TICKET_PRICE + SERVICE_FEE) * REFUND_RATE`.
   The comment at the top of the file says the service fee is NOT refunded.
   Result: `calcRefund(1)` = 325.8 instead of 315, `calcRefund(2)` = 651.6 instead of 630.
   The branch's own tests (`tests/refund.test.js`) fail because of this.
   Suggested fix: `return qty * TICKET_PRICE * REFUND_RATE;`
2. **format tests fail (₪0.00):** not caused by this branch. It was created from 155473a,
   before the price-formatting hotfix on main. Merge main into noa/refund before merging it.

## Why "it works for me" is not enough
The tests in the branch itself fail. Run `node tests/run.js` before asking for a merge.