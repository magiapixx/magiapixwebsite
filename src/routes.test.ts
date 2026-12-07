import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractHash,
  matchPageRoute,
  normalizePathname,
  resolveInternalHref,
} from './routes';
import { CASE_STUDIES, SERVICES, TESTIMONIALS } from './data/siteData';

test('normalizePathname cleans trailing slashes, queries, and hashes', () => {
  assert.equal(normalizePathname('/work/'), '/work');
  assert.equal(normalizePathname('/about?foo=1#top'), '/about');
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname(''), '/');
});

test('extractHash parses fragment identifiers cleanly', () => {
  assert.equal(extractHash('./#serviceS'), 'serviceS');
  assert.equal(extractHash('./about#procesS'), 'procesS');
  assert.equal(extractHash('./work'), null);
});

test('resolveInternalHref handles relative, parent, and external links', () => {
  assert.deepEqual(resolveInternalHref('./', '/work'), { pathname: '/', hash: null });
  assert.deepEqual(resolveInternalHref('../', '/work/lukaku'), { pathname: '/', hash: null });
  assert.deepEqual(resolveInternalHref('./work/lukaku', '/'), { pathname: '/work/lukaku', hash: null });
  assert.deepEqual(resolveInternalHref('./makanaki', '/work/lukaku'), {
    pathname: '/work/makanaki',
    hash: null,
  });
  assert.deepEqual(resolveInternalHref('#serviceS', '/'), { pathname: '/', hash: 'serviceS' });
  assert.equal(resolveInternalHref('https://example.com', '/'), null);
  assert.equal(resolveInternalHref('mailto:hello@magiapix.com', '/contact'), null);
});

test('matchPageRoute resolves all application pages and case study slugs', () => {
  assert.deepEqual(matchPageRoute('/'), { page: 'home' });
  assert.deepEqual(matchPageRoute('/work'), { page: 'work' });
  assert.deepEqual(matchPageRoute('/about'), { page: 'about' });
  assert.deepEqual(matchPageRoute('/contact'), { page: 'contact' });
  assert.deepEqual(matchPageRoute('/work/lukaku'), { page: 'work-case', slug: 'lukaku' });
  assert.deepEqual(matchPageRoute('/work/veritas'), { page: 'work-case', slug: 'veritas' });
  assert.deepEqual(matchPageRoute('/work/zanku'), { page: 'work-case', slug: 'veritas' });
  assert.deepEqual(matchPageRoute('/work/veloura'), { page: 'work-case', slug: 'veloura' });
  assert.deepEqual(matchPageRoute('/work/unknown'), { page: 'work' });
});

test('portfolio data sets have complete case studies, services, and testimonials', () => {
  assert.equal(SERVICES.length, 5);
  assert.equal(TESTIMONIALS.length, 3);
  const slugs = Object.keys(CASE_STUDIES) as Array<keyof typeof CASE_STUDIES>;
  assert.equal(slugs.length, 5);
  for (const slug of slugs) {
    const study = CASE_STUDIES[slug];
    assert.ok(study.galleryImages.length >= 4);
    assert.ok(study.galleryImages.every((img) => img.length > 0));
    assert.ok(study.nextSlug in CASE_STUDIES);
  }
  assert.equal(CASE_STUDIES.kikiski.galleryImages.length, 4);
  assert.equal(CASE_STUDIES.makanaki.nextHref, 'https://veritas.magiapix.com/');
});
