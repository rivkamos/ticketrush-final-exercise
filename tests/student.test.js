const { calcTotal } = require('../js/pricing');

test('student discount: 2 tickets', function () { assertEq((2, true), 619); });
test('no discount for regular price', function () { assertEq(calcTotal(2, false), 724); });
const { calcTotal } = require('../js/pricing');

test('student discount: 2 tickets', function () { assertEq(calcTotal(2, false, true), 619); });
test('no discount for regular price', function () { assertEq(calcTotal(2, false), 724); });