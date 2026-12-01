const { joinWaitlist } = require('../js/waitlist');

function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

test('adds a valid email, trimmed and lowercased', function () { assertEq(same(joinWaitlist([], '  Dana@Mail.COM '), ['dana@mail.com']), true); });
test('invalid email returns the list unchanged', function () { assertEq(same(joinWaitlist(['a@b.com'], 'nope'), ['a@b.com']), true); });
test('no dot after @ is invalid', function () { assertEq(same(joinWaitlist([], 'a@b'), []), true); });
test('duplicate email is not added twice', function () { assertEq(same(joinWaitlist(['a@b.com'], 'A@B.com'), ['a@b.com']), true); });
test('does not mutate the original list', function () { const l = []; joinWaitlist(l, 'a@b.com'); assertEq(l.length, 0); });