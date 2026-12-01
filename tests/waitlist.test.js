const { joinWaitlist } = require('../js/waitlist');

test('adds a valid email and returns a new array', function () {
  const list = [];
  const out = joinWaitlist(list, 'a@b.com');
  assertEq(out.length, 1);
  assertEq(list.length, 0);
});
test('trims and lowercases the email', function () { assertEq(joinWaitlist([], '  A@B.COM ')[0], 'a@b.com'); });
test('does not add an existing email', function () { assertEq(joinWaitlist(['a@b.com'], 'A@b.com').length, 1); });
test('invalid email is not added (no @)', function () { assertEq(joinWaitlist([], 'abc').length, 0); });
test('invalid email is not added (no dot after @)', function () { assertEq(joinWaitlist([], 'a@b').length, 0); });
