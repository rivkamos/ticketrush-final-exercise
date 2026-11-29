const { calcTotal } = require('../js/pricing');

test('student discount: 2 tickets', function () { assertEq(calcTotal(2, false, true), 619); });
test('no discount for regular price', function () { assertEq(calcTotal(2, false, false), 724); });
test('member and student gets only the larger discount', function () { assertEq(calcTotal(2, true, true), 584); });
test('student may buy up to 8', function () { assertEq(calcTotal(8, false, true), 2476); });
test('member who is a student is still limited to 6', function () { assertEq(calcTotal(7, true, true), null); });