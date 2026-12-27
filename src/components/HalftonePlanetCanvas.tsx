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

// Restrained, sparse background specks (far fewer for editorial calm)
const STAR_SPECKS = generateStarSpecks(18, 2026);
const AXIAL_TILT_RAD = (-19 * Math.PI) / 180;
const RING_PITCH_RAD = (74 * Math.PI) / 180;
const RING_RADII = [
  1.27, 1.33, 1.39, 1.45, 1.51,
  // Division gap
  1.61, 1.67, 1.73,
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

    let targetLightX = -0.62;
    let targetLightY = -0.46;
    let currentLightX = targetLightX;
    let currentLightY = targetLightY;

    const getMetrics = () => ({
      cx: width * 0.5,
      cy: height * 0.5,
      radius: Math.min(width * 0.26, height * 0.36),
    });

    const paintStaticGuides = () => {
      if (!bgCtx || width === 0 || height === 0) return;
      bgCanvas.width = Math.max(1, Math.floor(width * dpr));
      bgCanvas.height = Math.max(1, Math.floor(height * dpr));

      bgCtx.save();
      bgCtx.scale(dpr, dpr);
      bgCtx.clearRect(0, 0, width, height);

      const { cx, cy, radius } = getMetrics();

      // Restrained single soft lighting field behind the lit side (no loud neon halo)
      const aura = bgCtx.createRadialGradient(
        cx - radius * 0.3,
        cy - radius * 0.24,
        radius * 0.08,
        cx,
        cy,
        radius * 1.55
      );
      aura.addColorStop(0, 'rgba(40, 184, 174, 0.09)');
      aura.addColorStop(0.55, 'rgba(13, 116, 118, 0.03)');
      aura.addColorStop(1, 'rgba(9, 24, 34, 0)');
      bgCtx.fillStyle = aura;
      bgCtx.fillRect(0, 0, width, height);

      // Single crisp precision orbit ellipse with subtle back/front contrast
      bgCtx.save();
      bgCtx.translate(cx, cy);
      bgCtx.rotate(AXIAL_TILT_RAD);

      bgCtx.strokeStyle = 'rgba(116, 176, 172, 0.14)';
      bgCtx.lineWidth = 0.85;
      bgCtx.setLineDash([2, 6]);
      bgCtx.beginPath();
      bgCtx.ellipse(0, 0, radius * 1.9, radius * 0.52, 0, Math.PI, Math.PI * 2);
      bgCtx.stroke();

      bgCtx.strokeStyle = 'rgba(116, 176, 172, 0.26)';
      bgCtx.beginPath();
      bgCtx.ellipse(0, 0, radius * 1.9, radius * 0.52, 0, 0, Math.PI);
      bgCtx.stroke();

      // Minimal polar axis ticks
      bgCtx.setLineDash([]);
      bgCtx.strokeStyle = 'rgba(116, 176, 172, 0.25)';
      bgCtx.beginPath();
      bgCtx.moveTo(0, -radius * 1.14);
      bgCtx.lineTo(0, -radius * 1.34);
      bgCtx.moveTo(0, radius * 1.14);
      bgCtx.lineTo(0, radius * 1.34);
      bgCtx.stroke();
      bgCtx.restore();

      // Sparse static specks (calm, non-blinking)
      bgCtx.fillStyle = '#74B0AC';
      for (const star of STAR_SPECKS) {
        const sx = star.nx * width;
        const sy = star.ny * height;
        if (Math.hypot(sx - cx, sy - cy) < radius * 1.25) continue;
        bgCtx.globalAlpha = star.alpha * 0.36;
        bgCtx.beginPath();
        bgCtx.arc(sx, sy, Math.min(1.2, star.r), 0, Math.PI * 2);
        bgCtx.fill();
      }
      bgCtx.globalAlpha = 1;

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
      const baseR = width < 420 ? 1.05 : 1.26;

      for (let ri = 0; ri < RING_RADII.length; ri++) {
        const ringScale = RING_RADII[ri];
        const ringR = radius * ringScale;
        const isOuterBand = ri >= 5;
        const dotCount = Math.round((isOuterBand ? 78 : 90) * (ringScale / 1.5));

        for (let i = 0; i < dotCount; i++) {
          const angle = (i / dotCount) * Math.PI * 2 + ri * 0.05;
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
          const depthFactor = 0.62 + 0.38 * ((zDepth / ringR + 1) * 0.5);
          const bandFade = isOuterBand ? 0.8 : 0.94;
          const len = Math.hypot(sx, sy, zDepth) || 1;
          const facing = (sx * lightDir.x + sy * lightDir.y + zDepth * lightDir.z) / len;

          let r = baseR * depthFactor * bandFade;
          if (inShadow) {
            r *= 0.7;
          } else if (facing > 0.25) {
            r *= 1.1;
          }
          r = Math.max(0.45, r);

          const path = inShadow
            ? shadowPath
            : facing > 0.14
              ? litBrightPath
              : litMidPath;
          path.moveTo(px + r, py);
          path.arc(px, py, r, 0, Math.PI * 2);
        }
      }

      targetCtx.fillStyle = '#183645';
      targetCtx.globalAlpha = frontHalf ? 0.32 : 0.18;
      targetCtx.fill(shadowPath);

      targetCtx.fillStyle = '#158E8F';
      targetCtx.globalAlpha = frontHalf ? 0.66 : 0.4;
      targetCtx.fill(litMidPath);

      targetCtx.fillStyle = '#55C9C0';
      targetCtx.globalAlpha = frontHalf ? 0.86 : 0.56;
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
        // Deliberately slow, serene rotation
        phase += dt * 0.12;
      }

      currentLightX += (targetLightX - currentLightX) * 0.08;
      currentLightY += (targetLightY - currentLightY) * 0.08;

      const lightDir = normalizeVec3({
        x: currentLightX,
        y: currentLightY,
        z: 0.64,
      });

      const { cx, cy, radius } = getMetrics();

      pCtx.save();
      pCtx.setTransform(1, 0, 0, 1, 0, 0);
      pCtx.clearRect(0, 0, planetCanvas.width, planetCanvas.height);
      pCtx.scale(dpr, dpr);

      // 1. Back half of planetary ring
      drawRingDotsBatched(pCtx, cx, cy, radius, lightDir, false);

      // 2. Clean occlusion disc behind sphere
      pCtx.globalCompositeOperation = 'destination-out';
      pCtx.fillStyle = '#000';
      pCtx.beginPath();
      pCtx.arc(cx, cy, radius + 1.5, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.globalCompositeOperation = 'source-over';

      // Hairline silhouette circle with restrained rim arc
      pCtx.strokeStyle = 'rgba(116, 176, 172, 0.2)';
      pCtx.lineWidth = 0.9;
      pCtx.beginPath();
      pCtx.arc(cx, cy, radius + 0.5, 0, Math.PI * 2);
      pCtx.stroke();

      const lightAngle = Math.atan2(lightDir.y, lightDir.x);
      pCtx.strokeStyle = 'rgba(85, 201, 192, 0.42)';
      pCtx.lineWidth = 1.1;
      pCtx.lineCap = 'round';
      pCtx.beginPath();
      pCtx.arc(cx, cy, radius + 0.5, lightAngle - 0.85, lightAngle + 0.85);
      pCtx.stroke();

      // 3. Controlled halftone dot density across sphere
      const spacing = width < 420 ? 6.4 : width < 640 ? 7.2 : 8.0;
      const maxDotR = spacing * 0.42;
      const minVisibleR = 0.42;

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
          const r = Math.pow(lum, 0.78) * maxDotR;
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
        pCtx.globalAlpha = TEAL_DOT_BUCKETS[b].alpha * 0.92;
        pCtx.fill(buckets[b]);
      }
      pCtx.globalAlpha = 1;

      // 4. Cutout under front ring band
      pCtx.save();
      pCtx.globalCompositeOperation = 'destination-out';
      pCtx.translate(cx, cy);
      pCtx.rotate(AXIAL_TILT_RAD);
      const cosP = Math.cos(RING_PITCH_RAD);
      const innerR = radius * 1.23;
      const outerR = radius * 1.77;
      pCtx.fillStyle = '#000';
      pCtx.beginPath();
      pCtx.ellipse(0, 0, outerR, outerR * cosP, 0, 0, Math.PI, false);
      pCtx.ellipse(0, 0, innerR, innerR * cosP, 0, Math.PI, 0, true);
      pCtx.closePath();
      pCtx.fill();
      pCtx.restore();

      // 5. Front half of planetary ring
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
      if (now - lastDrawTime >= 50) {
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

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      targetLightX = -0.62 + nx * 0.5;
      targetLightY = -0.46 + ny * 0.42;
    };

    const handlePointerLeave = () => {
      targetLightX = -0.62;
      targetLightY = -0.46;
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
      className={`relative w-full h-[280px] sm:h-[340px] lg:h-[440px] select-none bg-transparent ${className}`}
      role="img"
      aria-label="Ilustrasi planet halftone Gizen Labs dengan kepadatan titik terkontrol, orbit presisi, dan pencahayaan teal lembut"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
