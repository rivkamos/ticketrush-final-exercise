const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });

// early access: 20% member discount on the ticket price, service fee not discounted
test('member pays 280 + 12 per ticket (2 tickets = 584)', function () { assertEq(calcTotal(2, true), 584); });
test('non-member explicitly passed pays full price', function () { assertEq(calcTotal(2, false), 724); });
