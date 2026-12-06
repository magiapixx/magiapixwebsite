import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TESTIMONIAL_AUTOPLAY_MS,
  TESTIMONIAL_ENTRY_HOLD_MS,
  getAutoplayDelayMs,
  getNextTestimonialIndex,
  getPrevTestimonialIndex,
} from './testimonialCarousel';

test('getNextTestimonialIndex advances and wraps cleanly', () => {
  assert.equal(getNextTestimonialIndex(0, 3), 1);
  assert.equal(getNextTestimonialIndex(1, 3), 2);
  assert.equal(getNextTestimonialIndex(2, 3), 0);
  assert.equal(getNextTestimonialIndex(0, 0), 0);
});

test('getPrevTestimonialIndex rewinds and wraps cleanly', () => {
  assert.equal(getPrevTestimonialIndex(2, 3), 1);
  assert.equal(getPrevTestimonialIndex(1, 3), 0);
  assert.equal(getPrevTestimonialIndex(0, 3), 2);
  assert.equal(getPrevTestimonialIndex(0, 0), 0);
});

test('autoplay timings use quick initial viewport entry hold and readable cadence', () => {
  assert.equal(getAutoplayDelayMs(true), TESTIMONIAL_ENTRY_HOLD_MS);
  assert.equal(getAutoplayDelayMs(false), TESTIMONIAL_AUTOPLAY_MS);
  assert.ok(TESTIMONIAL_ENTRY_HOLD_MS < TESTIMONIAL_AUTOPLAY_MS);
  assert.ok(TESTIMONIAL_AUTOPLAY_MS >= 2500 && TESTIMONIAL_AUTOPLAY_MS <= 6000);
});
