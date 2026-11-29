const { joinWaitlist } = require('../js/waitlist'); // טוען את הפונקציה

test('adds a cleaned email', function () { assertEq(JSON.stringify(joinWaitlist([], '  Dana@Mail.com ')), '["dana@mail.com"]'); }); // ניקוי רווחים ואותיות
test('does not change the original list', function () { const l = []; joinWaitlist(l, 'a@b.com'); assertEq(l.length, 0); });       // מערך חדש
test('ignores email without @', function () { assertEq(joinWaitlist(['a@b.com'], 'bad.com').length, 1); });                       // בלי @
test('ignores email without dot after @', function () { assertEq(joinWaitlist(['a@b.com'], 'x@bad').length, 1); });               // בלי נקודה אחרי @
test('does not add duplicates', function () { assertEq(joinWaitlist(['a@b.com'], ' A@B.com').length, 1); });                       // כפילות