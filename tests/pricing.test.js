const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });
test('member pays 584 for two', function () { assertEq(calcTotal(2, true), 584); });
test('member limit is 6', function () { assertEq(maxTickets(true), 6); });
test('member over limit is null', function () { assertEq(calcTotal(7, true), null); });
test('zero tickets is null', function () { assertEq(calcTotal(0), null); });
