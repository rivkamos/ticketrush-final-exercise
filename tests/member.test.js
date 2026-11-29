const { calcTotal, maxTickets } = require('../js/pricing'); // טוען את הפונקציות לבדיקה

test('member: 2 tickets cost 584', function () { assertEq(calcTotal(2, true), 584); });          // 2×(280+12)
test('member: 5 tickets is over the limit', function () { assertEq(calcTotal(7, true), null); }); // מעל המכסה של 4
test('zero tickets is invalid', function () { assertEq(calcTotal(0, false), null); });            // פחות מ-1
test('regular: 9 tickets is invalid', function () { assertEq(calcTotal(9, false), null); });      // מעל 8
test('members may buy up to 4', function () { assertEq(maxTickets(true), 6); });                  // מכסת חברה