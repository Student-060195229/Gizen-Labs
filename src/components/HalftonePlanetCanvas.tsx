import React, { useEffect, useRef } from 'react';
import {
  TEAL_DOT_BUCKETS,
  generateStarSpecks,
  getTealDotBucket,
  isRingPointInShadow,
  normalizeVec3,
  sampleSphereHalftone,
} from '../utils/halftonePlanet';

interface HalftonePlanetCanvasProps {
  className?: string;
}

const STAR_SPECKS = generateStarSpecks(54, 2026);
const AXIAL_TILT_RAD = (-20 * Math.PI) / 180;
const RING_PITCH_RAD = (74 * Math.PI) / 180;
const RING_RADII = [
  1.26, 1.31, 1.36, 1.41, 1.46, 1.51,
  // Cassini-style division gap between 1.51 and 1.61
  1.61, 1.66, 1.71, 1.76,
];

interface OrbitNode {
  angleOffset: number;
  speed: number;
  radiusScale: number;
  size: number;
}

const ORBIT_NODES: OrbitNode[] = [
  { angleOffset: 0.4, speed: 0.24, radiusScale: 1.92, size: 2.6 },
  { angleOffset: 3.1, speed: 0.24, radiusScale: 1.92, size: 2.1 },
  { angleOffset: 1.9, speed: -0.16, radiusScale: 2.12, size: 1.9 },
];

export const HalftonePlanetCanvas: React.FC<HalftonePlanetCanvasProps> = ({
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Offscreen transparent caches: static orbital guides + dynamic planet occlusion layer
    const bgCanvas = document.createElement('canvas');
    const bgCtx = bgCanvas.getContext('2d');
    const planetCanvas = document.createElement('canvas');
    const pCtx = planetCanvas.getContext('2d');
    if (!pCtx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let phase = 0.65;
    let lastDrawTime = 0;

    // Gentle interactive pointer lighting + subtle parallax offset
    let targetLightX = -0.62;
    let targetLightY = -0.48;
    let currentLightX = targetLightX;
    let currentLightY = targetLightY;
    let targetShiftX = 0;
    let targetShiftY = 0;
    let currentShiftX = 0;
    let currentShiftY = 0;

    const getMetrics = () => ({
      cx: width * 0.5 + currentShiftX,
      cy: height * 0.5 + currentShiftY,
      radius: Math.min(width * 0.255, height * 0.355),
    });

    const paintStaticGuides = () => {
      if (!bgCtx || width === 0 || height === 0) return;
      bgCanvas.width = Math.max(1, Math.floor(width * dpr));
      bgCanvas.height = Math.max(1, Math.floor(height * dpr));

      bgCtx.save();
      bgCtx.scale(dpr, dpr);
      bgCtx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width * 0.255, height * 0.355);
      const cosT = Math.cos(AXIAL_TILT_RAD);
      const sinT = Math.sin(AXIAL_TILT_RAD);

      // Multi-layer atmospheric radial lighting (soft teal core, subtle deep cyan halo, charcoal falloff)
      const outerAtmo = bgCtx.createRadialGradient(
        cx,
        cy,
        radius * 0.25,
        cx,
        cy,
        radius * 2.15
      );
      outerAtmo.addColorStop(0, 'rgba(20, 184, 166, 0.08)');
      outerAtmo.addColorStop(0.5, 'rgba(13, 116, 118, 0.035)');
      outerAtmo.addColorStop(1, 'rgba(7, 20, 30, 0)');
      bgCtx.fillStyle = outerAtmo;
      bgCtx.fillRect(0, 0, width, height);

      const litAtmo = bgCtx.createRadialGradient(
        cx - radius * 0.36,
        cy - radius * 0.3,
        radius * 0.06,
        cx - radius * 0.14,
        cy - radius * 0.12,
        radius * 1.48
      );
      litAtmo.addColorStop(0, 'rgba(45, 212, 191, 0.14)');
      litAtmo.addColorStop(0.42, 'rgba(20, 184, 166, 0.06)');
      litAtmo.addColorStop(1, 'rgba(7, 20, 30, 0)');
      bgCtx.fillStyle = litAtmo;
      bgCtx.fillRect(0, 0, width, height);

      // Orbital ellipse guides with subtle back/front depth separation
      bgCtx.save();
      bgCtx.translate(cx, cy);
      bgCtx.rotate(AXIAL_TILT_RAD);

      // Back half of primary orbit (quieter for spatial depth)
      bgCtx.strokeStyle = 'rgba(121, 184, 178, 0.12)';
      bgCtx.lineWidth = 1;
      bgCtx.setLineDash([2, 6]);
      bgCtx.beginPath();
      bgCtx.ellipse(0, 0, radius * 1.92, radius * 0.54, 0, Math.PI, Math.PI * 2);
      bgCtx.stroke();

      // Front half of primary orbit (crisper)
      bgCtx.strokeStyle = 'rgba(121, 184, 178, 0.28)';
      bgCtx.beginPath();
      bgCtx.ellipse(0, 0, radius * 1.92, radius * 0.54, 0, 0, Math.PI);
      bgCtx.stroke();

      // Secondary outer ultra-thin orbital track
      bgCtx.strokeStyle = 'rgba(45, 212, 191, 0.1)';
      bgCtx.setLineDash([1, 10]);
      bgCtx.beginPath();
      bgCtx.ellipse(0, 0, radius * 2.12, radius * 0.64, 0, 0, Math.PI * 2);
      bgCtx.stroke();

      // Tilted polar axis hairline ticks protruding from north/south poles
      bgCtx.setLineDash([]);
      bgCtx.strokeStyle = 'rgba(121, 184, 178, 0.28)';
      bgCtx.beginPath();
      bgCtx.moveTo(0, -radius * 1.12);
      bgCtx.lineTo(0, -radius * 1.38);
      bgCtx.moveTo(0, radius * 1.12);
      bgCtx.lineTo(0, radius * 1.38);
      bgCtx.stroke();

      // Subtle polar coordinate endpoints
      bgCtx.fillStyle = 'rgba(94, 234, 212, 0.72)';
      bgCtx.beginPath();
      bgCtx.arc(0, -radius * 1.44, 1.75, 0, Math.PI * 2);
      bgCtx.moveTo(1.75, radius * 1.44);
      bgCtx.arc(0, radius * 1.44, 1.75, 0, Math.PI * 2);
      bgCtx.fill();
      bgCtx.restore();

      // Subtle rotated horizon hairline
      bgCtx.strokeStyle = 'rgba(121, 184, 178, 0.08)';
      bgCtx.beginPath();
      bgCtx.moveTo(cx - radius * 1.65 * cosT, cy - radius * 1.65 * sinT);
      bgCtx.lineTo(cx + radius * 1.65 * cosT, cy + radius * 1.65 * sinT);
      bgCtx.stroke();

      // Selective subtle corner registration ticks (+)
      const margin = 18;
      const arm = 4.5;
      const corners = [
        [margin, margin],
        [width - margin, margin],
        [margin, height - margin],
        [width - margin, height - margin],
      ];
      bgCtx.strokeStyle = 'rgba(121, 184, 178, 0.22)';
      bgCtx.lineWidth = 1;
      bgCtx.beginPath();
      for (const [x, y] of corners) {
        bgCtx.moveTo(x - arm, y + 0.5);
        bgCtx.lineTo(x + arm + 1, y + 0.5);
        bgCtx.moveTo(x + 0.5, y - arm);
        bgCtx.lineTo(x + 0.5, y + arm + 1);
      }
      bgCtx.stroke();

      bgCtx.restore();
    };

    const drawAmbientParticles = (
      targetCtx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      radius: number,
      t: number
    ) => {
      targetCtx.save();
      targetCtx.fillStyle = '#79B8B2';
      for (let i = 0; i < STAR_SPECKS.length; i++) {
        const star = STAR_SPECKS[i];
        const driftX = prefersReducedMotion ? 0 : Math.sin(t * 0.5 + i * 1.3) * 3.5;
        const driftY = prefersReducedMotion ? 0 : Math.cos(t * 0.38 + i * 0.9) * 4.5;
        const sx = star.nx * width + driftX - currentShiftX * 0.5;
        const sy = star.ny * height + driftY - currentShiftY * 0.5;
        if (Math.hypot(sx - cx, sy - cy) < radius * 1.2) continue;
        if ((sx < 28 || sx > width - 28) && (sy < 28 || sy > height - 28)) continue;
        const twinkle = prefersReducedMotion ? 1 : 0.78 + 0.22 * Math.sin(t * 1.05 + i);
        targetCtx.globalAlpha = star.alpha * 0.52 * twinkle;
        targetCtx.beginPath();
        targetCtx.arc(sx, sy, star.r, 0, Math.PI * 2);
        targetCtx.fill();
      }
      targetCtx.globalAlpha = 1;
      targetCtx.restore();
    };

    const drawOrbitingNodes = (
      targetCtx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      radius: number,
      t: number
    ) => {
      const cosT = Math.cos(AXIAL_TILT_RAD);
      const sinT = Math.sin(AXIAL_TILT_RAD);
      targetCtx.save();
      for (const node of ORBIT_NODES) {
        const ang = node.angleOffset + t * node.speed;
        const rx = radius * node.radiusScale;
        const ry = radius * (node.radiusScale > 2 ? 0.64 : 0.54);
        const lx = Math.cos(ang) * rx;
        const ly = Math.sin(ang) * ry;
        const px = cx + lx * cosT - ly * sinT;
        const py = cy + lx * sinT + ly * cosT;
        const isFront = Math.sin(ang) >= 0;

        // Subtle depth-aware halo (quieter when node orbits behind planet)
        const glow = targetCtx.createRadialGradient(px, py, 0, px, py, node.size * 4.2);
        glow.addColorStop(0, isFront ? 'rgba(94, 234, 212, 0.36)' : 'rgba(45, 212, 191, 0.16)');
        glow.addColorStop(1, 'rgba(45, 212, 191, 0)');
        targetCtx.fillStyle = glow;
        targetCtx.beginPath();
        targetCtx.arc(px, py, node.size * 4.2, 0, Math.PI * 2);
        targetCtx.fill();

        targetCtx.globalAlpha = isFront ? 0.92 : 0.45;
        targetCtx.fillStyle = '#99F6E4';
        targetCtx.beginPath();
        targetCtx.arc(px, py, isFront ? node.size : node.size * 0.8, 0, Math.PI * 2);
        targetCtx.fill();
      }
      targetCtx.globalAlpha = 1;
      targetCtx.restore();
    };

    const drawRingDotsBatched = (
      targetCtx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      radius: number,
      lightDir: { x: number; y: number; z: number },
      frontHalf: boolean
    ) => {
      const cosT = Math.cos(AXIAL_TILT_RAD);
      const sinT = Math.sin(AXIAL_TILT_RAD);
      const cosP = Math.cos(RING_PITCH_RAD);
      const sinP = Math.sin(RING_PITCH_RAD);

      const litBrightPath = new Path2D();
      const litMidPath = new Path2D();
      const shadowPath = new Path2D();
      const baseR = width < 420 ? 1.15 : 1.44;

      for (let ri = 0; ri < RING_RADII.length; ri++) {
        const ringScale = RING_RADII[ri];
        const ringR = radius * ringScale;
        const isOuterBand = ri >= 6;
        const dotCount = Math.round((isOuterBand ? 94 : 112) * (ringScale / 1.5));

        for (let i = 0; i < dotCount; i++) {
          const angle = (i / dotCount) * Math.PI * 2 + ri * 0.045;
          const lx = Math.cos(angle) * ringR;
          const lyLocal = Math.sin(angle) * ringR;

          const yPitched = lyLocal * cosP;
          const zDepth = lyLocal * sinP;
          if ((zDepth >= 0) !== frontHalf) continue;

          const sx = lx * cosT - yPitched * sinT;
          const sy = lx * sinT + yPitched * cosT;
          const px = cx + sx;
          const py = cy + sy;
          if (px < 4 || px > width - 4 || py < 4 || py > height - 4) continue;

          const inShadow = isRingPointInShadow(sx, sy, zDepth, radius, lightDir);
          const depthFactor = 0.58 + 0.42 * ((zDepth / ringR + 1) * 0.5);
          const bandFade = isOuterBand
            ? ri === 9
              ? 0.58
              : 0.86
            : ri === 0
              ? 0.62
              : 0.94;

          const len = Math.hypot(sx, sy, zDepth) || 1;
          const facing = (sx * lightDir.x + sy * lightDir.y + zDepth * lightDir.z) / len;

          let r = baseR * depthFactor * bandFade;
          if (inShadow) {
            r *= 0.72;
          } else if (facing > 0.25) {
            r *= 1.15;
          }
          r = Math.max(0.5, r);

          const path = inShadow
            ? shadowPath
            : facing > 0.12
              ? litBrightPath
              : litMidPath;
          path.moveTo(px + r, py);
          path.arc(px, py, r, 0, Math.PI * 2);
        }
      }

      targetCtx.fillStyle = '#0F3D4E';
      targetCtx.globalAlpha = frontHalf ? 0.34 : 0.2;
      targetCtx.fill(shadowPath);

      targetCtx.fillStyle = '#14B8A6';
      targetCtx.globalAlpha = frontHalf ? 0.76 : 0.46;
      targetCtx.fill(litMidPath);

      targetCtx.fillStyle = '#2DD4BF';
      targetCtx.globalAlpha = frontHalf ? 0.96 : 0.64;
      targetCtx.fill(litBrightPath);

      targetCtx.globalAlpha = 1;
    };

    const drawFrame = (now: number) => {
      if (
        canvas.width <= 0 ||
        canvas.height <= 0 ||
        bgCanvas.width <= 0 ||
        bgCanvas.height <= 0 ||
        planetCanvas.width <= 0 ||
        planetCanvas.height <= 0
      ) {
        return;
      }

      const dt = lastDrawTime > 0 ? Math.min(0.1, (now - lastDrawTime) / 1000) : 0;
      lastDrawTime = now;

      if (!prefersReducedMotion) {
        phase += dt * 0.22;
      }

      currentLightX += (targetLightX - currentLightX) * 0.12;
      currentLightY += (targetLightY - currentLightY) * 0.12;
      currentShiftX += (targetShiftX - currentShiftX) * 0.08;
      currentShiftY += (targetShiftY - currentShiftY) * 0.08;

      const lightDir = normalizeVec3({
        x: currentLightX,
        y: currentLightY,
        z: 0.62,
      });

      const { cx, cy, radius } = getMetrics();

      pCtx.save();
      pCtx.setTransform(1, 0, 0, 1, 0, 0);
      pCtx.clearRect(0, 0, planetCanvas.width, planetCanvas.height);
      pCtx.scale(dpr, dpr);

      // Slowly drifting ambient dust particles
      drawAmbientParticles(pCtx, cx, cy, radius, phase * 1.4);

      // Dynamic orbiting teal nodes on the ellipse tracks
      drawOrbitingNodes(pCtx, cx, cy, radius, phase * 1.5);

      // 1. Back half of planetary ring
      drawRingDotsBatched(pCtx, cx, cy, radius, lightDir, false);

      // 2. Transparent hole occluding back rings behind the sphere
      pCtx.globalCompositeOperation = 'destination-out';
      pCtx.fillStyle = '#000';
      pCtx.beginPath();
      pCtx.arc(cx, cy, radius + 1.5, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.globalCompositeOperation = 'source-over';

      // Multi-stop Fresnel atmospheric interior lighting on sphere
      const rimGlow = pCtx.createRadialGradient(
        cx - radius * 0.34,
        cy - radius * 0.28,
        radius * 0.14,
        cx,
        cy,
        radius * 1.03
      );
      rimGlow.addColorStop(0, 'rgba(94, 234, 212, 0.08)');
      rimGlow.addColorStop(0.6, 'rgba(13, 116, 118, 0.02)');
      rimGlow.addColorStop(0.92, 'rgba(45, 212, 191, 0.11)');
      rimGlow.addColorStop(1, 'rgba(153, 246, 228, 0.22)');
      pCtx.fillStyle = rimGlow;
      pCtx.beginPath();
      pCtx.arc(cx, cy, radius, 0, Math.PI * 2);
      pCtx.fill();

      // Base translucent silhouette outline
      pCtx.strokeStyle = 'rgba(121, 184, 178, 0.18)';
      pCtx.lineWidth = 1;
      pCtx.beginPath();
      pCtx.arc(cx, cy, radius + 0.5, 0, Math.PI * 2);
      pCtx.stroke();

      // Directional cyan rim lighting arc following pointer light angle (restrained, no neon blowout)
      const lightAngle = Math.atan2(lightDir.y, lightDir.x);
      pCtx.save();
      pCtx.strokeStyle = 'rgba(94, 234, 212, 0.56)';
      pCtx.lineWidth = 1.4;
      pCtx.lineCap = 'round';
      pCtx.beginPath();
      pCtx.arc(cx, cy, radius + 0.6, lightAngle - 0.92, lightAngle + 0.92);
      pCtx.stroke();

      pCtx.strokeStyle = 'rgba(45, 212, 191, 0.18)';
      pCtx.lineWidth = 3.2;
      pCtx.beginPath();
      pCtx.arc(cx, cy, radius + 0.8, lightAngle - 0.72, lightAngle + 0.72);
      pCtx.stroke();
      pCtx.restore();

      // 3. Core Halftone / Dot-Matrix Planet Sphere
      const spacing = width < 420 ? 5.6 : width < 640 ? 6.4 : 7.0;
      const maxDotR = spacing * 0.47;
      const minVisibleR = 0.44;

      const startX = Math.floor(-radius / spacing) * spacing;
      const endX = Math.ceil(radius / spacing) * spacing;
      const startY = Math.floor(-radius / spacing) * spacing;
      const endY = Math.ceil(radius / spacing) * spacing;

      const buckets = TEAL_DOT_BUCKETS.map(() => new Path2D());
      let rowIdx = 0;

      for (let dy = startY; dy <= endY; dy += spacing) {
        const rowOffset = rowIdx % 2 === 0 ? 0 : spacing * 0.5;
        rowIdx++;

        for (let dxBase = startX; dxBase <= endX; dxBase += spacing) {
          const dx = dxBase + rowOffset;
          const sample = sampleSphereHalftone(
            dx,
            dy,
            radius,
            lightDir,
            AXIAL_TILT_RAD,
            phase
          );
          if (!sample.visible) continue;

          const lum = sample.light;
          const r = Math.pow(lum, 0.72) * maxDotR;
          if (r < minVisibleR) continue;

          const bucketIdx = getTealDotBucket(lum);
          const px = cx + dx;
          const py = cy + dy;
          buckets[bucketIdx].moveTo(px + r, py);
          buckets[bucketIdx].arc(px, py, r, 0, Math.PI * 2);
        }
      }

      for (let b = 0; b < TEAL_DOT_BUCKETS.length; b++) {
        pCtx.fillStyle = TEAL_DOT_BUCKETS[b].fill;
        pCtx.globalAlpha = TEAL_DOT_BUCKETS[b].alpha;
        pCtx.fill(buckets[b]);
      }
      pCtx.globalAlpha = 1;

      // 4. Clean annular cutout under front ring band
      pCtx.save();
      pCtx.globalCompositeOperation = 'destination-out';
      pCtx.translate(cx, cy);
      pCtx.rotate(AXIAL_TILT_RAD);
      const cosP = Math.cos(RING_PITCH_RAD);
      const innerR = radius * 1.22;
      const outerR = radius * 1.79;
      pCtx.fillStyle = '#000';
      pCtx.beginPath();
      pCtx.ellipse(0, 0, outerR, outerR * cosP, 0, 0, Math.PI, false);
      pCtx.ellipse(0, 0, innerR, innerR * cosP, 0, Math.PI, 0, true);
      pCtx.closePath();
      pCtx.fill();
      pCtx.restore();

      // 5. Front half of planetary ring sweeping across lower hemisphere
      drawRingDotsBatched(pCtx, cx, cy, radius, lightDir, true);
      pCtx.restore();

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bgCanvas, 0, 0);
      ctx.drawImage(planetCanvas, 0, 0);
      ctx.restore();
    };

    const tick = (now: number) => {
      if (now - lastDrawTime >= 40) {
        drawFrame(now);
      }
      rafId = requestAnimationFrame(tick);
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) {
        return;
      }
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      planetCanvas.width = canvas.width;
      planetCanvas.height = canvas.height;

      paintStaticGuides();
      drawFrame(performance.now());
    };

    // Listen to pointer across the hero window for effortless subtle parallax
    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      targetLightX = -0.62 + nx * 0.78;
      targetLightY = -0.48 + ny * 0.68;
      targetShiftX = nx * 14;
      targetShiftY = ny * 10;
    };

    const handlePointerLeave = () => {
      targetLightX = -0.62;
      targetLightY = -0.48;
      targetShiftX = 0;
      targetShiftY = 0;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[290px] sm:h-[360px] lg:h-[470px] select-none bg-transparent ${className}`}
      role="img"
      aria-label="Ilustrasi planet halftone dot-matrix Gizen Labs dengan partikel lambat, cincin teal dinamis, dan kedalaman visual"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
