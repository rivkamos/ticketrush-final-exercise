const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 4', function () { assertEq(maxTickets(), 4); });
test('members may buy up to 8', function () { assertEq(maxTickets(true), 8); });
