const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2,false,false), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1,false,false), 362); });
test('tow tickets costs 619', function () {assertEq(calcTotal(2, false, true), 619);});
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });
