import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatCaseStudyStatus,
  formatDeliveryMode,
  getCaseStudyStatusDescription,
} from './labels';

test('formatCaseStudyStatus maps English status labels to Bahasa Indonesia', () => {
  assert.equal(formatCaseStudyStatus('Real Portfolio'), 'Demo Website');
  assert.equal(formatCaseStudyStatus('Concept Project'), 'Proyek Konsep');
  assert.equal(formatCaseStudyStatus('Solution Demonstration'), 'Demonstrasi Solusi');
  assert.equal(
    formatCaseStudyStatus('Supporting Digital Implementation'),
    'Implementasi Web Pendukung'
  );
});

test('getCaseStudyStatusDescription explains each project status honestly', () => {
  assert.match(getCaseStudyStatusDescription('Real Portfolio'), /tanpa klaim klien/i);
  assert.match(getCaseStudyStatusDescription('Concept Project'), /bukan klaim proyek klien/i);
  assert.match(getCaseStudyStatusDescription('Solution Demonstration'), /data simulasi/i);
  assert.match(
    getCaseStudyStatusDescription('Supporting Digital Implementation'),
    /non-AI/i
  );
});

test('formatDeliveryMode maps engagement modes to Bahasa Indonesia', () => {
  assert.equal(formatDeliveryMode('Consulting'), 'Konsultasi');
  assert.equal(formatDeliveryMode('Implementation'), 'Implementasi');
  assert.equal(formatDeliveryMode('Managed Services'), 'Pendampingan Rutin');
});
