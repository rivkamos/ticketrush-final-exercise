const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });
test('members pay 584 for two tickets', function () { assertEq(calcTotal(2, true), 584); });
test('members may buy up to 6', function () { assertEq(maxTickets(true), 6); });
test('member over the limit returns null', function () { assertEq(calcTotal(7, true), null); });
test('zero tickets returns null', function () { assertEq(calcTotal(0, false), null); });
test('regular over the limit returns null', function () { assertEq(calcTotal(9, false), null); });