import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TEAL_DOT_BUCKETS,
  generateStarSpecks,
  getTealDotBucket,
  isRingPointInShadow,
  normalizeVec3,
  sampleSphereHalftone,
} from './halftonePlanet';

test('normalizeVec3 produces unit length vector', () => {
  const n = normalizeVec3({ x: -3, y: 4, z: 0 });
  const len = Math.hypot(n.x, n.y, n.z);
  assert.ok(Math.abs(len - 1) < 1e-6);
});

test('sampleSphereHalftone hides points outside planet radius', () => {
  const light = normalizeVec3({ x: -0.6, y: -0.5, z: 0.6 });
  const outside = sampleSphereHalftone(120, 0, 100, light, -0.35, 0);
  assert.equal(outside.visible, false);
  assert.equal(outside.density, 0);
});

test('sampleSphereHalftone makes shadow side denser than lit side', () => {
  const light = normalizeVec3({ x: -0.7, y: -0.5, z: 0.5 });
  const lit = sampleSphereHalftone(-55, -35, 100, light, -0.35, 0);
  const shadow = sampleSphereHalftone(65, 45, 100, light, -0.35, 0);
  assert.equal(lit.visible, true);
  assert.equal(shadow.visible, true);
  assert.ok(
    shadow.density > lit.density,
    `Expected shadow density (${shadow.density}) > lit density (${lit.density})`
  );
  assert.ok(shadow.density <= 1 && shadow.density >= 0);
  assert.ok(lit.density <= 1 && lit.density >= 0);
});

test('isRingPointInShadow casts shadow behind planet opposite light direction', () => {
  const light = normalizeVec3({ x: -1, y: 0, z: 0 });
  // Directly behind planet along +X (opposite -X light)
  assert.equal(isRingPointInShadow(140, 0, 0, 100, light), true);
  // In front of planet along -X (toward light)
  assert.equal(isRingPointInShadow(-140, 0, 0, 100, light), false);
  // Far off axis
  assert.equal(isRingPointInShadow(140, 150, 0, 100, light), false);
});

test('generateStarSpecks is deterministic and avoids center planet disc', () => {
  const a = generateStarSpecks(40, 2026);
  const b = generateStarSpecks(40, 2026);
  assert.deepEqual(a, b);
  assert.ok(a.length > 0);
  for (const s of a) {
    assert.ok(Math.hypot(s.nx - 0.5, s.ny - 0.5) >= 0.28);
  }
});

test('getTealDotBucket maps shadow to translucent dark blue and highlight to bright cyan', () => {
  const shadowIdx = getTealDotBucket(0.05);
  const midIdx = getTealDotBucket(0.32);
  const litIdx = getTealDotBucket(0.58);
  const brightIdx = getTealDotBucket(0.9);
  assert.ok(shadowIdx < midIdx && midIdx < litIdx && litIdx < brightIdx);
  assert.equal(TEAL_DOT_BUCKETS[brightIdx].fill, '#2DD4BF');
  assert.ok(
    TEAL_DOT_BUCKETS[shadowIdx].alpha < TEAL_DOT_BUCKETS[brightIdx].alpha
  );
});
