import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimate } from './batches.mjs';

for (const [p, o, basic, big] of [
  [1, 0, 1, 1], [0, 1001, 2, 1], [5000, 1000, 2, 2],
  [5001, 1001, 4, 2], [50000, 10000, 20, 2],
  [50001, 10001, 22, 4], [100000, 100000, 120, 12]
]) {
  test(p + ' products, ' + o + ' orders', () => {
    const result = estimate(p, o);
    assert.equal(result.Basic.total, basic);
    assert.equal(result.Big.total, big);
  });
}
test('invalid counts', () => {
  for (const input of [[0,0], [-1,1], [1,1.5], [NaN,1], ['5',1], [100001,1]]) {
    assert.throws(() => estimate(...input), RangeError);
  }
});
