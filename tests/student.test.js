const { calcTotal } = require('../js/pricing'); // טוען את פונקציית החישוב

test('student discount: 2 tickets', function () { assertEq(calcTotal(2, false, true), 619); });           // 2×(297.5+12)
test('no discount for regular price', function () { assertEq(calcTotal(2, false, false), 724); });        // בלי הנחה
test('member and student get only the bigger discount', function () { assertEq(calcTotal(2, true, true), 584); }); // 20% בלבד