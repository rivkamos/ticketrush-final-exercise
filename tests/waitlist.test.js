const { joinWaitlist } = require('../js/waitlist');

test('adds a valid email, trimmed and lowercased', function () { assertEq(joinWaitlist([], '  Dana@Mail.COM '), ['dana@mail.com']); });
test('invalid email returns the list unchanged', function () { assertEq(joinWaitlist(['a@b.com'], 'nope'), ['a@b.com']); });
test('no dot after @ is invalid', function () { assertEq(joinWaitlist([], 'a@b'), []); });
test('duplicate email is not added twice', function () { assertEq(joinWaitlist(['a@b.com'], 'A@B.com'), ['a@b.com']); });
test('does not mutate the original list', function () { const l = []; joinWaitlist(l, 'a@b.com'); assertEq(l.length, 0); });