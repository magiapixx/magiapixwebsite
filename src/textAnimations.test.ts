import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_TEXT_ANIMATION_SELECTION,
  HERO_ANIMATION_PRESETS,
  INTERACTIVE_ANIMATION_PRESETS,
  NARRATIVE_ANIMATION_PRESETS,
  REVEAL_ANIMATION_PRESETS,
  getHeroMotionProps,
  getHeroPreset,
  getInteractivePreset,
  getInteractiveVariants,
  getNarrativePreset,
  getRevealPreset,
  getTextRevealCssVars,
  normalizeTextAnimationSelection,
  parseTextAnimationSelection,
} from './textAnimations';

test('all four text animation categories expose multiple distinct presets without framer naming', () => {
  assert.ok(HERO_ANIMATION_PRESETS.length >= 4);
  assert.ok(REVEAL_ANIMATION_PRESETS.length >= 4);
  assert.ok(NARRATIVE_ANIMATION_PRESETS.length >= 4);
  assert.ok(INTERACTIVE_ANIMATION_PRESETS.length >= 4);

  const allPresets = [
    ...HERO_ANIMATION_PRESETS,
    ...REVEAL_ANIMATION_PRESETS,
    ...NARRATIVE_ANIMATION_PRESETS,
    ...INTERACTIVE_ANIMATION_PRESETS,
  ];
  for (const preset of allPresets) {
    assert.equal(preset.id.toLowerCase().includes('framer'), false);
    assert.equal(preset.label.toLowerCase().includes('framer'), false);
  }
  assert.equal(DEFAULT_TEXT_ANIMATION_SELECTION.hero, 'cinematic-glide');
  assert.equal(DEFAULT_TEXT_ANIMATION_SELECTION.reveal, 'editorial-silk');
});

test('normalizeTextAnimationSelection preserves valid IDs and falls back on invalid values', () => {
  const normalized = normalizeTextAnimationSelection({
    hero: 'curtain-unfold',
    reveal: 'unknown-preset',
    narrative: 'word-rise',
    interactive: 42,
  });

  assert.deepEqual(normalized, {
    hero: 'curtain-unfold',
    reveal: DEFAULT_TEXT_ANIMATION_SELECTION.reveal,
    narrative: 'word-rise',
    interactive: DEFAULT_TEXT_ANIMATION_SELECTION.interactive,
  });
});

test('parseTextAnimationSelection handles malformed JSON gracefully', () => {
  assert.deepEqual(parseTextAnimationSelection(null), DEFAULT_TEXT_ANIMATION_SELECTION);
  assert.deepEqual(parseTextAnimationSelection('{bad json'), DEFAULT_TEXT_ANIMATION_SELECTION);
  assert.deepEqual(
    parseTextAnimationSelection('{"hero":"crisp-snap","reveal":"snappy-fade"}'),
    {
      ...DEFAULT_TEXT_ANIMATION_SELECTION,
      hero: 'crisp-snap',
      reveal: 'snappy-fade',
    },
  );
});

test('getTextRevealCssVars outputs synchronized CSS custom properties for active presets', () => {
  const vars = getTextRevealCssVars({
    hero: 'cinematic-glide',
    reveal: 'editorial-silk',
    narrative: 'word-rise',
    interactive: 'slide-editorial',
  });

  assert.equal(vars['--text-reveal-duration'], '1150ms');
  assert.equal(vars['--text-reveal-y'], '42px');
  assert.equal(vars['--text-reveal-delay-scale'], '1.2');
  assert.equal(vars['--text-narrative-duration'], '640ms');
  assert.equal(vars['--text-narrative-y'], '14px');
});

test('preset lookups always return valid objects', () => {
  assert.equal(getHeroPreset('cinematic-glide').yOffsetPx, 44);
  assert.equal(getRevealPreset('subtle-zoom').scaleFrom, 0.97);
  assert.equal(getNarrativePreset('line-fade').mode, 'block');
  assert.equal(getNarrativePreset('char-cascade').durationMs, 1500);
  assert.equal(getNarrativePreset('char-cascade').staggerMs, 16);
  assert.equal(getNarrativePreset('char-cascade').maxDelayMs, 1200);
  assert.equal(getInteractivePreset('soft-dissolve').axis, 'none');
});

test('getHeroMotionProps respects clip mask presets and reduced motion', () => {
  const clipProps = getHeroMotionProps(getHeroPreset('curtain-unfold'), 1, false);
  assert.equal((clipProps.initial as { clipPath?: string }).clipPath, 'inset(0 0 100% 0)');
  assert.equal(clipProps.transition.delay, 0.09);

  const reduced = getHeroMotionProps(getHeroPreset('cinematic-glide'), 2, true);
  assert.deepEqual(reduced.initial, { opacity: 0 });
  assert.equal(reduced.transition.delay, 0);
});

test('getInteractiveVariants builds directional and dissolve variants safely', () => {
  const vertical = getInteractiveVariants(getInteractivePreset('vertical-mask'), 0.5, false);
  const enterFn = vertical.enter as (dir: number) => { opacity: number; y: number };
  assert.deepEqual(enterFn(1), { opacity: 0, y: 9 });

  const reduced = getInteractiveVariants(getInteractivePreset('slide-editorial'), 1, true);
  assert.deepEqual(reduced.enter, { opacity: 0 });
});
