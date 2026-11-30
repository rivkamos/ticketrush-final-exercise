const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });
test('two member tickets cost 584', function () { assertEq(calcTotal(2, true), 584); });
test('four member tickets are allowed', function () { assertEq(calcTotal(4, true), 1168); });
test('five member tickets are allowed', function () { assertEq(calcTotal(5, true), 1460); });
test('six member tickets are allowed', function () { assertEq(calcTotal(6, true), 1752); });
test('seven member tickets are rejected', function () { assertEq(calcTotal(7, true), null); });
test('zero tickets are rejected', function () { assertEq(calcTotal(0, false), null); });
test('eight regular tickets are allowed', function () { assertEq(calcTotal(8, false), 2896); });
test('nine regular tickets are rejected', function () { assertEq(calcTotal(9, false), null); });
test('members may buy up to 6', function () { assertEq(maxTickets(true), 6); });