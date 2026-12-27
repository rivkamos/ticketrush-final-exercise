\# Code Review - Noa Refund



\- The refund incorrectly includes SERVICE\_FEE.

\- The refund should be 90% of the ticket price only.

\- Expected: 315 and 630.

\- Actual: 325.8 and 651.6.

\- Tests: 3 passed, 4 failed.



Recommendation: Remove SERVICE\_FEE from the refund calculation.

Do not merge before fixing the bug.

