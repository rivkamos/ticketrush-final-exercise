const { calcTotal } = require('../js/pricing');

test('student discount: 2 tickets', function () { assertEq(calcTotal(2, false, true), 619); });
test('no discount for regular price', function () { assertEq(calcTotal(2, false, false), 724); });
test('member and student gets only the larger discount', function () { assertEq(calcTotal(2, true, true), 584); });
test('student who is not a member may buy up to 8', function () { assertEq(calcTotal(8, false, true), 2476); });
test('member student is limited to 4', function () { assertEq(calcTotal(5, true, true), null); });
