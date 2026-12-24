export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface SphereSample {
  /** Normalized dot size in range [0, 1] where 1 is densest/darkest shadow dot. */
  density: number;
  /** Whether point lies on the visible front hemisphere. */
  visible: boolean;
  /** Normalized lighting value [0, 1] where 1 is brightest lit face. */
  light: number;
}

export function normalizeVec3(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

/**
 * Computes a deterministic, smooth planetary surface band/contour modulation
 * in range [-1, 1] so the halftone planet reads with subtle retro-futuristic
 * atmospheric strata as it slowly rotates.
 */
export function computeSurfaceModulation(
  nx: number,
  ny: number,
  nz: number,
  tiltRad: number,
  phase: number
): number {
  const cosT = Math.cos(tiltRad);
  const sinT = Math.sin(tiltRad);
  // Rotate normal into planet's tilted axial frame
  const rx = nx * cosT + ny * sinT;
  const ry = -nx * sinT + ny * cosT;

  const lon = Math.atan2(rx, Math.max(-1, Math.min(1, nz))) + phase;
  const lat = ry;

  const bands =
    Math.sin(lat * 11.5) * 0.42 +
    Math.sin(lat * 23.0 + Math.cos(lon * 2.0) * 0.45) * 0.24 +
    Math.cos(lon * 3.0 + lat * 6.0) * 0.2 +
    Math.sin(lon * 5.0 - lat * 9.0) * 0.14;

  return Math.max(-1, Math.min(1, bands));
}

/**
 * Evaluates halftone dot density [0, 1] for a 2D point (dx, dy) relative to
 * the planet center with radius R.
 */
export function sampleSphereHalftone(
  dx: number,
  dy: number,
  radius: number,
  lightDir: Vec3,
  tiltRad: number,
  phase: number
): SphereSample {
  const nx = dx / radius;
  const ny = dy / radius;
  const r2 = nx * nx + ny * ny;

  if (r2 > 1) {
    return { density: 0, visible: false, light: 1 };
  }

  const nz = Math.sqrt(Math.max(0, 1 - r2));
  const dot = nx * lightDir.x + ny * lightDir.y + nz * lightDir.z;
  const diffuse = Math.max(0, dot);

  // Classic print halftone curve: strong shadow crescent, crisp mid-tone bands
  const modulation = computeSurfaceModulation(nx, ny, nz, tiltRad, phase);
  const rim = Math.pow(1 - nz, 2.2);

  // Subtle bright crescent reflection near the far dark limb for retro sci-fi depth
  const backRimLight = rim * Math.max(0, -dot) * 0.16;

  // Base darkness: 0 on bright highlight, 1 in deep shadow
  let darkness = 1 - (diffuse * 0.86 + backRimLight);

  // Inject crisp latitude bands strongest across mid-tones / terminator
  const bandWeight = 0.22 * (0.45 + 0.55 * Math.sin(Math.min(1, darkness) * Math.PI));
  darkness += modulation * bandWeight;

  // Subtle edge outline boost on lit limb so the spherical contour remains razor-sharp
  if (r2 > 0.90 && diffuse > 0.25) {
    darkness = Math.max(darkness, 0.2 + (r2 - 0.90) * 2.2);
  }

  // Slight contrast shaping for crisp dot-matrix gradation
  const clamped = Math.max(0, Math.min(1, darkness));
  const shaped = Math.pow(clamped, 1.08);

  return {
    density: shaped,
    visible: true,
    light: 1 - clamped,
  };
}

/**
 * Computes whether a point on the planet's tilted equatorial ring plane
 * falls inside the planet's shadow cylinder cast opposite `lightDir`.
 */
export function isRingPointInShadow(
  rx: number,
  ry: number,
  rz: number,
  planetRadius: number,
  lightDir: Vec3
): boolean {
  // Project onto light direction: negative means behind the planet relative to light
  const alongLight = rx * lightDir.x + ry * lightDir.y + rz * lightDir.z;
  if (alongLight >= 0) return false;

  const perpX = rx - lightDir.x * alongLight;
  const perpY = ry - lightDir.y * alongLight;
  const perpZ = rz - lightDir.z * alongLight;
  const distSq = perpX * perpX + perpY * perpY + perpZ * perpZ;

  return distSq < planetRadius * planetRadius * 0.96;
}

/**
 * Generates deterministic star specks distributed around the canvas outside the planet.
 */
export function generateStarSpecks(count: number, seed = 42): Array<{
  nx: number;
  ny: number;
  r: number;
  alpha: number;
}> {
  let s = seed >>> 0;
  const next = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };

  const specks: Array<{ nx: number; ny: number; r: number; alpha: number }> = [];
  for (let i = 0; i < count; i++) {
    const nx = next();
    const ny = next();
    const distFromCenter = Math.hypot(nx - 0.5, ny - 0.5);
    // Keep specks mostly in the outer margins to preserve clean negative space
    if (distFromCenter < 0.28) continue;
    const sizeTier = next();
    const r = sizeTier > 0.88 ? 1.5 : sizeTier > 0.55 ? 1.0 : 0.7;
    const alpha = sizeTier > 0.85 ? 0.55 : 0.28;
    specks.push({ nx, ny, r, alpha });
  }
  return specks;
}

export interface DotBucketStyle {
  fill: string;
  alpha: number;
}

/**
 * Ordered from deepest shadow (fading into dark navy #0B1E28)
 * to brightest lit crescent (matching primary teal/cyan CTA #2DD4BF / #14B8A6).
 */
export const TEAL_DOT_BUCKETS: readonly DotBucketStyle[] = [
  { fill: '#0F3D4E', alpha: 0.24 }, // Deep shadow fade
  { fill: '#0D7476', alpha: 0.56 }, // Terminator mid-shadow
  { fill: '#14B8A6', alpha: 0.84 }, // Lit body teal
  { fill: '#2DD4BF', alpha: 0.98 }, // Bright cyan crescent
];

/**
 * Maps normalized lighting value [0, 1] to a discrete color bucket index
 * for batched Path2D canvas rendering.
 */
export function getTealDotBucket(light: number): number {
  if (light >= 0.72) return 3;
  if (light >= 0.46) return 2;
  if (light >= 0.22) return 1;
  return 0;
}

