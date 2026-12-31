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

test('member ticket limit is preserved', function () {
    assertEq(calcTotal(5, true, true), null);
});