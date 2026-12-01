const { joinWaitlist } = require('../js/waitlist');
function assertList(actual, expected) { assertEq(JSON.stringify(actual), JSON.stringify(expected)); }

test('adds a trimmed, lowercased email', function () {
  assertList(joinWaitlist([], '  Dana@Example.COM '), ['dana@example.com']);
});
test('does not modify the given list', function () {
  const list = ['a@b.com'];
  const result = joinWaitlist(list, 'c@d.com');
  assertList(list, ['a@b.com']);
  assertEq(result === list, false);
});
test('ignores an email without @', function () { assertList(joinWaitlist(['a@b.com'], 'dana.com'), ['a@b.com']); });
test('ignores an email without a dot after @', function () { assertList(joinWaitlist([], 'da.na@example'), []); });
test('does not add a duplicate', function () { assertList(joinWaitlist(['a@b.com'], ' A@B.com'), ['a@b.com']); });
