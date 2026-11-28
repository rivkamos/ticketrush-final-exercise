\# Refund Code Review



\*\*Status: Changes requested – do not merge.\*\*



Test results: 3 passed, 4 failed.



The refund calculation incorrectly includes the service fee. According to the requirements, customers should receive 90% of the ticket price only.



\- One ticket: expected 315, received 325.8.

\- Two tickets: expected 630, received 651.6.



The correct formula is `qty \* TICKET\_PRICE \* REFUND\_RATE`.



Two additional formatting tests fail due to the existing price formatting bug, unrelated to this feature.



Recommendation: fix the refund calculation and ensure all tests pass before merging.

