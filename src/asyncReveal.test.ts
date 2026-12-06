import test from 'node:test';
import assert from 'node:assert/strict';
import { asyncRevealProps, getAsyncRevealDelayMs, lineRevealProps } from './asyncReveal';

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

test('lineRevealProps outputs data-line-reveal attribute, --line-delay, and optional --line-color', () => {
  const props = lineRevealProps(1, { stepMs: 80, baseMs: 60, color: 'rgba(0, 0, 0, 0.15)' });
  assert.equal(props['data-line-reveal'], '');
  assert.equal((props.style as Record<string, string>)['--line-delay'], '140ms');
  assert.equal((props.style as Record<string, string>)['--line-color'], 'rgba(0, 0, 0, 0.15)');
});
