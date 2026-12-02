import test from 'node:test';
import assert from 'node:assert/strict';
import { findClosestElement, isInteractiveTarget } from './domTarget';

test('findClosestElement handles null, document-like, and text-node-like targets safely', () => {
  assert.equal(findClosestElement(null, 'a'), null);
  assert.equal(findClosestElement(undefined, 'a'), null);

  // Simulates document or window EventTarget without .closest
  const docTarget = {} as unknown as EventTarget;
  assert.equal(findClosestElement(docTarget, 'a'), null);

  // Simulates a Text node whose parentElement implements .closest
  const mockAnchor = { tagName: 'A' } as unknown as Element;
  const textNodeTarget = {
    nodeType: 3,
    parentElement: {
      closest: (sel: string) => (sel.includes('a') ? mockAnchor : null),
    },
  } as unknown as EventTarget;
  assert.equal(findClosestElement(textNodeTarget, 'a[href]'), mockAnchor);
});

test('isInteractiveTarget detects links and buttons safely without throwing', () => {
  const docTarget = {} as unknown as EventTarget;
  assert.equal(isInteractiveTarget(docTarget), false);

  const buttonTarget = {
    closest: (sel: string) => (sel.includes('button') ? ({} as Element) : null),
  } as unknown as EventTarget;
  assert.equal(isInteractiveTarget(buttonTarget), true);
});
