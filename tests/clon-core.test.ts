import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ClonCore = require('../assets/js/clon-core.js');

const SAMPLE_PROJECTS = [
  { id: 'mcare-pharmacy', categoryKey: 'software' },
  { id: 'ai-sign-language', categoryKey: 'ai' },
  { id: 'school-management', categoryKey: 'edtech' },
];

test('filterProjectsByCategory filters accurately and preserves all on "all"', () => {
  assert.equal(ClonCore.filterProjectsByCategory(SAMPLE_PROJECTS, 'all').length, 3);
  assert.deepEqual(
    ClonCore.filterProjectsByCategory(SAMPLE_PROJECTS, 'software').map((p: { id: string }) => p.id),
    ['mcare-pharmacy']
  );
  assert.deepEqual(
    ClonCore.filterProjectsByCategory(SAMPLE_PROJECTS, 'ai').map((p: { id: string }) => p.id),
    ['ai-sign-language']
  );
  assert.deepEqual(
    ClonCore.filterProjectsByCategory(SAMPLE_PROJECTS, 'edtech').map((p: { id: string }) => p.id),
    ['school-management']
  );
});

test('validateEnquiryForm rejects empty or invalid inputs cleanly', () => {
  const empty = ClonCore.validateEnquiryForm({});
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.fullName);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.service);
  assert.ok(empty.errors.description);

  const badEmailAndPhone = ClonCore.validateEnquiryForm({
    fullName: 'Amina Bello',
    email: 'not-an-email',
    phone: '123',
    service: 'Website Development',
    description: 'We need a clean corporate website for our organisation.',
  });
  assert.equal(badEmailAndPhone.valid, false);
  assert.ok(badEmailAndPhone.errors.email);
  assert.ok(badEmailAndPhone.errors.phone);
});

test('validateEnquiryForm accepts valid input with optional fields blank', () => {
  const valid = ClonCore.validateEnquiryForm({
    fullName: 'Ibrahim Musa',
    email: 'ibrahim@example.com',
    phone: '',
    organisation: '',
    service: 'Custom Software',
    description: 'We would like to build a tailored inventory monitoring system.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoLink and buildWhatsAppLink target official MIKFAH TECH contact endpoints', () => {
  const enquiry = {
    fullName: 'Fatima Usman',
    email: 'fatima@example.com',
    phone: '+2348012345678',
    organisation: 'Example School',
    service: 'School Management System',
    description: 'Exploring a digital records and attendance concept for next term.',
  };

  const mailto = ClonCore.buildMailtoLink(enquiry);
  const wa = ClonCore.buildWhatsAppLink(enquiry);

  assert.ok(mailto.startsWith('mailto:mikfahtech@gmail.com?subject='));
  assert.ok(mailto.includes(encodeURIComponent('School Management System')));
  assert.ok(mailto.includes(encodeURIComponent('Fatima Usman')));

  assert.ok(wa.startsWith('https://wa.me/2349069384731?text='));
  assert.ok(wa.includes(encodeURIComponent('Example School')));
});
