const { joinWaitlist } = require('../js/waitlist');

test('trims and lowercases email', function () { assertEq(JSON.stringify(joinWaitlist([], '  Dana@Mail.COM ')), '["dana@mail.com"]'); });
test('ignores duplicates', function () { assertEq(joinWaitlist(['a@b.co'], 'A@B.CO').length, 1); });
test('ignores invalid emails', function () { assertEq(joinWaitlist([], 'abc@def').length + joinWaitlist([], 'abc').length + joinWaitlist([], 'abc.def@ghi').length, 0); });
test('does not mutate input', function () { const o = ['x@y.co']; const out = joinWaitlist(o, 'z@y.co'); assertEq(o.length === 1 && out.length === 2 && out !== o, true); });
