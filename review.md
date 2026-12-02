\# Review: noa/refund



\*\*Verdict: not ready to merge.\*\*



\## Test results

`node tests/run.js` - 3 passed, 4 failed.



\## Issues found



\### 1. Bug in calcRefund (js/refund.js)

\- The refund includes 90% of the service fee as well.

\- Noa's own tests expect 315 per ticket (350 x 0.9), i.e. the service fee is not refunded.

\- Actual result: 325.8 for 1 ticket, 651.6 for 2 tickets.

\- Fix: `return qty \* TICKET\_PRICE \* REFUND\_RATE;`



\### 2. Branch is based on an old main

\- The branch starts at 155473a, which still contains the "0.00" price bug.

\- Both format tests fail ("₪0.00").

\- The fix (revert of 73924c4) is already in main. Please update the branch from main before merging.



\## What works

\- The refund logic is in a separate file and covered by tests.

\- No unrelated files were changed.

