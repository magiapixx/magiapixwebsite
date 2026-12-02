import assert from 'node:assert/strict';
import test from 'node:test';
import { LENIS_CONFIG, resolveScrollTarget, smoothExpoOut } from './scrollConfig';

test('smoothExpoOut is bounded at endpoints and monotonically increasing', () => {
  assert.equal(smoothExpoOut(0), 0);
  assert.equal(smoothExpoOut(-0.5), 0);
  assert.equal(smoothExpoOut(1), 1);
  assert.equal(smoothExpoOut(1.5), 1);

  const samples = [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1].map(smoothExpoOut);
  for (let i = 1; i < samples.length; i++) {
    assert.ok(samples[i] >= samples[i - 1], `Expected monotonic curve at index ${i}`);
  }
  assert.ok(samples[3] > 0.95, 'Exponential ease-out should accelerate early and settle smoothly');
});

test('LENIS_CONFIG enables wheel smoothing, autoRaf, and reduced-motion support', () => {
  assert.equal(LENIS_CONFIG.smoothWheel, true);
  assert.equal(LENIS_CONFIG.autoRaf, true);
  assert.equal(LENIS_CONFIG.respectReducedMotion, true);
  assert.ok(LENIS_CONFIG.duration > 0);
});

test('resolveScrollTarget normalizes empty and hash targets', () => {
  assert.deepEqual(resolveScrollTarget(null), { type: 'top' });
  assert.deepEqual(resolveScrollTarget(''), { type: 'top' });
  assert.deepEqual(resolveScrollTarget('#'), { type: 'top' });
  assert.deepEqual(resolveScrollTarget('serviceS'), { type: 'hash', id: 'serviceS' });
  assert.deepEqual(resolveScrollTarget('#procesS'), { type: 'hash', id: 'procesS' });
});
