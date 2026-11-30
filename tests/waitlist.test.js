
const { joinWaitlist } = require('../js/waitlist');

test('adds a valid email', function () {
  assertEq(joinWaitlist([], 'TEST@gmail.com').length, 1);
});

test('normalizes email', function () {
  assertEq(joinWaitlist([], ' TEST@GMAIL.COM ')[0], 'test@gmail.com');
});

test('does not add invalid email', function () {
  assertEq(joinWaitlist([], 'invalid').length, 0);
});

test('does not add duplicate email', function () {
  assertEq(joinWaitlist(['test@gmail.com'], 'TEST@gmail.com').length, 1);
});

test('does not change original array', function () {
  const original = ['a@gmail.com'];
  joinWaitlist(original, 'b@gmail.com');
  assertEq(original.length, 1);
});
