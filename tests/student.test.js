const { calcTotal } = require('../js/pricing');

test('student discount: 2 tickets', function () {
    assertEq(calcTotal(2, false, true), 619);
});

test('no discount for regular price', function () {
    assertEq(calcTotal(2, false, false), 724);
});

test('member discount: 2 tickets', function () {
    assertEq(calcTotal(2, true, false), 584);
});

test('discounts do not accumulate', function () {
    assertEq(calcTotal(2, true, true), 584);
});

test('member can buy 6 tickets', function () {
  assertEq(calcTotal(6, true, true), 1752);
});

test('member cannot buy 7 tickets', function () {
  assertEq(calcTotal(7, true, true), null);
});