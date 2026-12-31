const { calcTotal, maxTickets } = require('../js/pricing');

test('member pays 20% off the ticket price only', function () { assertEq(calcTotal(2, true, false), 584); });
test('member cap is 6 tickets', function () { assertEq(maxTickets(true), 6); });
test('6 tickets for a member is valid', function () { assertEq(calcTotal(6, true, false), 1752); });
test('7 tickets for a member is invalid', function () { assertEq(calcTotal(7, true, false), null); });
test('0 tickets is invalid', function () { assertEq(calcTotal(0, false, false), null); });
test('9 tickets for a regular customer is invalid', function () { assertEq(calcTotal(9, false, false), null); });
test('service fee is not discounted', function () { assertEq(calcTotal(1, true, false), 292); });
