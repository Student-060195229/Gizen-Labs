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

const STAR_SPECKS = generateStarSpecks(46, 2026);
const AXIAL_TILT_RAD = (-21 * Math.PI) / 180;
const RING_PITCH_RAD = (74 * Math.PI) / 180;
const RING_RADII = [
  1.27, 1.32, 1.37, 1.42, 1.47, 1.52,
  // Cassini-style division gap between 1.52 and 1.61
  1.61, 1.66, 1.71, 1.76,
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

    // Gentle interactive pointer lighting target
    let targetLightX = -0.62;
    let targetLightY = -0.48;
    let currentLightX = targetLightX;
    let currentLightY = targetLightY;

    const getMetrics = () => ({
      cx: width * 0.5,
      cy: height * 0.5,
      radius: Math.min(width * 0.25, height * 0.35),
    });

    const paintStaticGuides = () => {
      if (!bgCtx || width === 0 || height === 0) return;
      bgCanvas.width = Math.floor(width * dpr);
      bgCanvas.height = Math.floor(height * dpr);

      bgCtx.save();
      bgCtx.scale(dpr, dpr);
      bgCtx.clearRect(0, 0, width, height);

      const { cx, cy, radius } = getMetrics();
      const cosT = Math.cos(AXIAL_TILT_RAD);
      const sinT = Math.sin(AXIAL_TILT_RAD);

      // Subtle radial atmospheric teal glow behind the planet (very soft, seamless on #0B1E28)
      const aura = bgCtx.createRadialGradient(
        cx - radius * 0.25,
        cy - radius * 0.2,
        radius * 0.1,
        cx,
        cy,
        radius * 1.65
      );
      aura.addColorStop(0, 'rgba(45, 212, 191, 0.08)');
      aura.addColorStop(0.55, 'rgba(20, 184, 166, 0.03)');
      aura.addColorStop(1, 'rgba(11, 30, 40, 0)');
      bgCtx.fillStyle = aura;
      bgCtx.fillRect(0, 0, width, height);

      // Delicate translucent teal orbital ellipse guide
      bgCtx.save();
      bgCtx.translate(cx, cy);
      bgCtx.rotate(AXIAL_TILT_RAD);

      bgCtx.strokeStyle = 'rgba(121, 184, 178, 0.2)';
      bgCtx.lineWidth = 1;
      bgCtx.setLineDash([2, 6]);
      bgCtx.beginPath();
      bgCtx.ellipse(0, 0, radius * 1.92, radius * 0.54, 0, 0, Math.PI * 2);
      bgCtx.stroke();

      // Tilted polar axis hairline ticks protruding from north/south poles
      bgCtx.setLineDash([]);
      bgCtx.strokeStyle = 'rgba(121, 184, 178, 0.34)';
      bgCtx.beginPath();
      bgCtx.moveTo(0, -radius * 1.12);
      bgCtx.lineTo(0, -radius * 1.38);
      bgCtx.moveTo(0, radius * 1.12);
      bgCtx.lineTo(0, radius * 1.38);
      bgCtx.stroke();

      // Tiny polar dots
      bgCtx.fillStyle = 'rgba(45, 212, 191, 0.72)';
      bgCtx.beginPath();
      bgCtx.arc(0, -radius * 1.44, 1.8, 0, Math.PI * 2);
      bgCtx.moveTo(1.8, radius * 1.44);
      bgCtx.arc(0, radius * 1.44, 1.8, 0, Math.PI * 2);
      bgCtx.fill();
      bgCtx.restore();

      // Outer horizontal registration ticks
      bgCtx.strokeStyle = 'rgba(121, 184, 178, 0.2)';
      bgCtx.lineWidth = 1;
      const guideR = radius * 1.16;
      const tick = 6;
      bgCtx.beginPath();
      bgCtx.moveTo(cx - guideR - tick, cy);
      bgCtx.lineTo(cx - guideR + 2, cy);
      bgCtx.moveTo(cx + guideR - 2, cy);
      bgCtx.lineTo(cx + guideR + tick, cy);
      bgCtx.stroke();

      // Subtle rotated horizon hairline
      bgCtx.strokeStyle = 'rgba(121, 184, 178, 0.1)';
      bgCtx.beginPath();
      bgCtx.moveTo(cx - radius * 1.65 * cosT, cy - radius * 1.65 * sinT);
      bgCtx.lineTo(cx + radius * 1.65 * cosT, cy + radius * 1.65 * sinT);
      bgCtx.stroke();

      // Corner technical registration marks (+) in muted teal
      const margin = 16;
      const arm = 5;
      const corners = [
        [margin, margin],
        [width - margin, margin],
        [margin, height - margin],
        [width - margin, height - margin],
      ];
      bgCtx.strokeStyle = 'rgba(121, 184, 178, 0.34)';
      bgCtx.lineWidth = 1;
      bgCtx.beginPath();
      for (const [x, y] of corners) {
        bgCtx.moveTo(x - arm, y + 0.5);
        bgCtx.lineTo(x + arm + 1, y + 0.5);
        bgCtx.moveTo(x + 0.5, y - arm);
        bgCtx.lineTo(x + 0.5, y + arm + 1);
      }
      bgCtx.stroke();

      // Sparse subtle cyan star specks outside the planet
      bgCtx.fillStyle = '#79B8B2';
      for (const star of STAR_SPECKS) {
        const sx = star.nx * width;
        const sy = star.ny * height;
        if (Math.hypot(sx - cx, sy - cy) < radius * 1.24) continue;
        if ((sx < 34 || sx > width - 34) && (sy < 34 || sy > height - 34)) {
          continue;
        }
        bgCtx.globalAlpha = star.alpha * 0.65;
        bgCtx.beginPath();
        bgCtx.arc(sx, sy, star.r, 0, Math.PI * 2);
        bgCtx.fill();
      }
      bgCtx.globalAlpha = 1;

      // Quiet archival plate labels aligned with bottom registration crosshairs
      bgCtx.fillStyle = 'rgba(121, 184, 178, 0.42)';
      bgCtx.font = '500 9.5px "IBM Plex Sans", ui-monospace, monospace';
      bgCtx.textBaseline = 'middle';
      bgCtx.fillText('FIG. 01', 30, height - margin + 0.5);
      bgCtx.textAlign = 'right';
      bgCtx.fillText('HALFTONE · DOT-MATRIX', width - 30, height - margin + 0.5);
      bgCtx.textAlign = 'left';

      bgCtx.restore();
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
      const baseR = width < 420 ? 1.15 : 1.42;

      for (let ri = 0; ri < RING_RADII.length; ri++) {
        const ringScale = RING_RADII[ri];
        const ringR = radius * ringScale;
        const isOuterBand = ri >= 6;
        const dotCount = Math.round((isOuterBand ? 92 : 108) * (ringScale / 1.5));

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
          if (px < 6 || px > width - 6 || py < 6 || py > height - 6) continue;

          const inShadow = isRingPointInShadow(sx, sy, zDepth, radius, lightDir);
          const depthFactor = 0.58 + 0.42 * ((zDepth / ringR + 1) * 0.5);
          const bandFade = isOuterBand
            ? ri === 9
              ? 0.58
              : 0.85
            : ri === 0
              ? 0.62
              : 0.94;

          // Lit side alignment with light source direction for smooth cyan -> teal -> dark fade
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

      // Shadowed portion fades into translucent deep blue
      targetCtx.fillStyle = '#0F3D4E';
      targetCtx.globalAlpha = frontHalf ? 0.34 : 0.2;
      targetCtx.fill(shadowPath);

      // Mid ring in muted teal (#14B8A6)
      targetCtx.fillStyle = '#14B8A6';
      targetCtx.globalAlpha = frontHalf ? 0.72 : 0.44;
      targetCtx.fill(litMidPath);

      // Sunlit front crescent of ring in bright cyan (#2DD4BF)
      targetCtx.fillStyle = '#2DD4BF';
      targetCtx.globalAlpha = frontHalf ? 0.94 : 0.62;
      targetCtx.fill(litBrightPath);

      targetCtx.globalAlpha = 1;
    };

    const drawFrame = (now: number) => {
      const dt = lastDrawTime > 0 ? Math.min(0.1, (now - lastDrawTime) / 1000) : 0;
      lastDrawTime = now;

      if (!prefersReducedMotion) {
        phase += dt * 0.22;
      }

      currentLightX += (targetLightX - currentLightX) * 0.14;
      currentLightY += (targetLightY - currentLightY) * 0.14;
      const lightDir = normalizeVec3({
        x: currentLightX,
        y: currentLightY,
        z: 0.62,
      });

      const { cx, cy, radius } = getMetrics();

      // Render planet & rings on transparent offscreen canvas so destination-out cleanly occludes back rings
      pCtx.save();
      pCtx.setTransform(1, 0, 0, 1, 0, 0);
      pCtx.clearRect(0, 0, planetCanvas.width, planetCanvas.height);
      pCtx.scale(dpr, dpr);

      // 1. Back half of planetary ring
      drawRingDotsBatched(pCtx, cx, cy, radius, lightDir, false);

      // 2. Punch transparent hole for planet body so back rings disappear behind the sphere
      // without drawing any opaque disc over the hero background
      pCtx.globalCompositeOperation = 'destination-out';
      pCtx.fillStyle = '#000';
      pCtx.beginPath();
      pCtx.arc(cx, cy, radius + 1.5, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.globalCompositeOperation = 'source-over';

      // Subtle translucent cyan rim circle defining the planet silhouette
      pCtx.strokeStyle = 'rgba(45, 212, 191, 0.22)';
      pCtx.lineWidth = 1;
      pCtx.beginPath();
      pCtx.arc(cx, cy, radius + 0.5, 0, Math.PI * 2);
      pCtx.stroke();

      // 3. Core Halftone / Dot-Matrix Planet Sphere (lit = large bright cyan/teal, shadow = tiny fading blue)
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

          // Luminous dark-mode inversion: bright side carries largest crisp teal/cyan dots,
          // shadow side tapers softly into small translucent dark blue dots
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

      // 4. Clean transparent annular cutout under front ring band so rings read crisply over the sphere
      pCtx.save();
      pCtx.globalCompositeOperation = 'destination-out';
      pCtx.translate(cx, cy);
      pCtx.rotate(AXIAL_TILT_RAD);
      const cosP = Math.cos(RING_PITCH_RAD);
      const innerR = radius * 1.23;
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

      // Composite transparent static guides + occluded planet onto visible canvas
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
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      planetCanvas.width = canvas.width;
      planetCanvas.height = canvas.height;

      paintStaticGuides();
      drawFrame(performance.now());
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      targetLightX = -0.62 + nx * 0.9;
      targetLightY = -0.48 + ny * 0.8;
    };

    const handlePointerLeave = () => {
      targetLightX = -0.62;
      targetLightY = -0.48;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-72 sm:h-80 lg:h-[440px] select-none bg-transparent ${className}`}
      role="img"
      aria-label="Ilustrasi planet bergaya halftone dot-matrix transparan dengan titik-titik gradasi teal dan cyan yang menyatu dengan latar biru tua hero"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
