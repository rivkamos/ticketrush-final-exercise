const { calcTotal, maxTickets } = require('../js/pricing');

test('member gets 20% off ticket price only', function () { assertEq(calcTotal(2, true), 584); });
test('member limit is 6', function () { assertEq(maxTickets(true), 6); });
test('member over limit returns null', function () { assertEq(calcTotal(7, true), null); });
test('zero tickets returns null', function () { assertEq(calcTotal(0), null); });
test('regular over limit returns null', function () { assertEq(calcTotal(9, false), null); });
test('member may buy exactly 6', function () { assertEq(calcTotal(6, true), 1752); });
