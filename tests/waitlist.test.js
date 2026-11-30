const { joinWaitlist } = require('../js/waitlist');

function assertList(actual, expected) {
  assertEq(JSON.stringify(actual), JSON.stringify(expected));
}

test('adds a trimmed lowercase email', function () {
  assertList(joinWaitlist([], '  Dana@Example.COM '), ['dana@example.com']);
});
test('returns a new array without changing the original', function () {
  const list = ['a@b.com'];
  const result = joinWaitlist(list, 'c@d.com');
  assertEq(result === list, false);
  assertList(list, ['a@b.com']);
  assertList(result, ['a@b.com', 'c@d.com']);
});
test('rejects an email without @', function () {
  assertList(joinWaitlist(['a@b.com'], 'dana.example.com'), ['a@b.com']);
});
test('rejects an email without a dot after @', function () {
  assertList(joinWaitlist(['a@b.com'], 'dana.cohen@example'), ['a@b.com']);
});
test('does not add a duplicate email', function () {
  assertList(joinWaitlist(['a@b.com'], ' A@B.COM '), ['a@b.com']);
});
