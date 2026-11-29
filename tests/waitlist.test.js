const { joinWaitlist } = require('../js/waitlist');

function assertList(actual, expected) { assertEq(JSON.stringify(actual), JSON.stringify(expected)); }

test('adds a trimmed lowercase email', function () { assertList(joinWaitlist([], '  Dana@Mail.COM '), ['dana@mail.com']); });
test('does not add a duplicate', function () { assertList(joinWaitlist(['a@b.com'], 'A@B.com'), ['a@b.com']); });
test('ignores an email without @', function () { assertList(joinWaitlist(['a@b.com'], 'bad.com'), ['a@b.com']); });
test('ignores an email without a dot after @', function () { assertList(joinWaitlist([], 'a.b@com'), []); });
test('does not change the original list', function () {
  const list = ['a@b.com'];
  const result = joinWaitlist(list, 'c@d.com');
  assertList(list, ['a@b.com']);
  assertEq(result === list, false);
});