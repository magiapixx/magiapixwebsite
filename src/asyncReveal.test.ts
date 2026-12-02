import test from 'node:test';
import assert from 'node:assert/strict';
import { asyncRevealProps, getAsyncRevealDelayMs } from './asyncReveal';

test('getAsyncRevealDelayMs staggers sibling elements and caps at maxMs', () => {
  assert.equal(getAsyncRevealDelayMs(0), 0);
  assert.equal(getAsyncRevealDelayMs(1), 85);
  assert.equal(getAsyncRevealDelayMs(2), 170);
  assert.equal(getAsyncRevealDelayMs(10), 480);
  assert.equal(getAsyncRevealDelayMs(-3, { baseMs: 60 }), 60);
});

test('asyncRevealProps outputs data-async-reveal attribute and --async-delay CSS variable', () => {
  const props = asyncRevealProps(2, { stepMs: 90, baseMs: 40 });
  assert.equal(props['data-async-reveal'], '');
  assert.equal((props.style as Record<string, string>)['--async-delay'], '220ms');
});
