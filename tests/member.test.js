const { calcTotal, maxTickets } = require('../js/pricing');

test('member pays 20% off the ticket price only', function () { assertEq(calcTotal(2, true), 584); });
test('member cap is 4 tickets', function () { assertEq(maxTickets(true), 4); });
test('5 tickets for a member is invalid', function () { assertEq(calcTotal(5, true), null); });
test('0 tickets is invalid', function () { assertEq(calcTotal(0, false), null); });
test('9 tickets for a regular customer is invalid', function () { assertEq(calcTotal(9, false), null); });
test('service fee is not discounted', function () { assertEq(calcTotal(1, true), 292); });
