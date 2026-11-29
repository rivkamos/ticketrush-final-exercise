\# Review: noa/refund



\## Verdict

Do NOT merge yet - changes requested.



\## Bug: service fee is refunded

calcRefund computes qty \* (TICKET\_PRICE + SERVICE\_FEE) \* REFUND\_RATE,

so 90% of the service fee is refunded too. The spec says the fee is NOT refunded.



\- 1 ticket: returns 325.8, expected 315

\- 2 tickets: returns 651.6, expected 630



The branch's own refund tests fail, so "it works for me" is not accurate.



\## Suggested fix

return qty \* TICKET\_PRICE \* REFUND\_RATE;



\## Note

format.test.js also fails here, but not because of Noa's code:

the branch was created before the price fix on main.

