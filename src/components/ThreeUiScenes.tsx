"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

const ThreeEmberStorm = dynamic(
  () =>
    import("@designcodeio/threeui/components/EmberStorm").then(
      (mod) => mod.EmberStorm,
    ),
  { ssr: false },
);

const ThreeBallStudy = dynamic(
  () =>
    import("@designcodeio/threeui/components/BallStudy").then(
      (mod) => mod.BallStudy,
    ),
  { ssr: false },
);

const ThreeDiagnosticsPanel = dynamic(
  () =>
    import("@designcodeio/threeui/components/DiagnosticsPanel").then(
      (mod) => mod.DiagnosticsPanel,
    ),
  { ssr: false },
);

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}

function ViewportGate({
  children,
  eager = false,
  className = "",
  fallback,
}: {
  children: ReactNode;
  eager?: boolean;
  className?: string;
  fallback?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [shouldRender, setShouldRender] = useState(eager);

  useEffect(() => {
    if (reducedMotion) {
      setShouldRender(false);
      return;
    }
    if (eager) {
      setShouldRender(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldRender(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "320px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {!reducedMotion && shouldRender ? children : fallback ?? null}
    </div>
  );
}

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSize: number;
  depth: number; // 0.25 (far) -> 1.0 (near)
  color: string;
  alpha: number;
  phase: number;
}

/**
 * HeroEmberStage combines ThreeUI's EmberStorm WebGL scene with a vivid,
 * multi-plane scroll-parallax & pointer-reactive interactive ember canvas
 * so depth, motion, and cursor response are unmistakably visible.
 */
export function HeroEmberStage() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const shaderLayerRef = useRef<HTMLDivElement | null>(null);
  const glowLayerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const container = sectionRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const palette = [
      "254, 44, 2",   // Ember Red (#fe2c02)
      "255, 94, 42",  // Molten Orange
      "255, 148, 86", // Warm Amber
      "255, 255, 255", // Crisp Paper Spark
    ];

    const count = width < 640 ? 95 : 190;
    const particles: EmberParticle[] = Array.from({ length: count }, (_, i) => {
      const depthTier = i % 3 === 0 ? 0.32 : i % 3 === 1 ? 0.62 : 1.0;
      const colorIdx =
        i % 9 === 0 ? 3 : i % 4 === 0 ? 2 : i % 2 === 0 ? 1 : 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35 * depthTier,
        vy: -(0.18 + Math.random() * 0.55) * depthTier,
        baseSize: (1.0 + Math.random() * 2.2) * (0.65 + depthTier * 0.55),
        depth: depthTier,
        color: palette[colorIdx],
        alpha: 0.35 + depthTier * 0.52,
        phase: Math.random() * Math.PI * 2,
      };
    });

    // Smoothed pointer & scroll parallax state
    const pointer = {
      targetX: width * 0.5,
      targetY: height * 0.45,
      x: width * 0.5,
      y: height * 0.45,
      normX: 0,
      normY: 0,
      active: false,
      burst: 0,
    };
    let scrollY = window.scrollY;
    let smoothScrollY = scrollY;
    let isVisible = true;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const insideY = e.clientY >= rect.top - 80 && e.clientY <= rect.bottom + 80;
      if (!insideY) {
        pointer.active = false;
        return;
      }
      pointer.active = true;
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        pointer.targetX = e.clientX - rect.left;
        pointer.targetY = e.clientY - rect.top;
        pointer.active = true;
        pointer.burst = 1;
      }
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 },
    );
    observer.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    let rafId = 0;
    let tick = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      tick += 0.016;
      // Smooth pointer + scroll lerp
      pointer.x += (pointer.targetX - pointer.x) * 0.085;
      pointer.y += (pointer.targetY - pointer.y) * 0.085;
      pointer.normX = (pointer.x / Math.max(width, 1) - 0.5) * 2;
      pointer.normY = (pointer.y / Math.max(height, 1) - 0.5) * 2;
      pointer.burst *= 0.92;

      smoothScrollY += (scrollY - smoothScrollY) * 0.1;
      const clampedScroll = Math.min(smoothScrollY, height * 1.4);

      // Apply scroll + pointer parallax transform to ThreeUI EmberStorm layer
      if (shaderLayerRef.current) {
        const sx = -pointer.normX * 26;
        const sy = -pointer.normY * 18 + clampedScroll * 0.24;
        shaderLayerRef.current.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(1.14)`;
      }

      // Apply cursor-following volumetric Ember glow
      if (glowLayerRef.current) {
        const gx = pointer.x;
        const gy = pointer.y;
        const glowOpacity = pointer.active ? 0.92 : 0.58;
        glowLayerRef.current.style.opacity = `${glowOpacity}`;
        glowLayerRef.current.style.background = `radial-gradient(520px circle at ${gx.toFixed(0)}px ${gy.toFixed(0)}px, rgba(254, 44, 2, 0.24), rgba(255, 110, 50, 0.09) 38%, rgba(0, 0, 0, 0) 72%)`;
      }

      ctx.clearRect(0, 0, width, height);

      // Pre-compute rendered positions with 3D depth parallax + cursor physics
      const rendered: Array<{
        rx: number;
        ry: number;
        p: EmberParticle;
        nearFactor: number;
      }> = [];

      const interactionRadius = 230;
      const burstBoost = pointer.burst * 9;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gentle orbital / rising ember drift
        p.x += p.vx + Math.sin(tick * 0.9 + p.phase) * 0.18 * p.depth;
        p.y += p.vy;

        // Wrap around edges
        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;

        // Multi-plane parallax offsets (pointer + vertical scroll)
        const pxOffset = -pointer.normX * 48 * p.depth;
        const pyOffset =
          -pointer.normY * 32 * p.depth - clampedScroll * 0.34 * p.depth;

        let rx = p.x + pxOffset;
        let ry = ((p.y + pyOffset) % (height + 60) + (height + 60)) % (height + 60) - 30;

        // Direct interactive cursor physics (magnetic swirl + subtle repel)
        const dx = rx - pointer.x;
        const dy = ry - pointer.y;
        const dist = Math.hypot(dx, dy);
        let nearFactor = 0;

        if (dist < interactionRadius && dist > 1) {
          nearFactor = 1 - dist / interactionRadius;
          const force = nearFactor * nearFactor * (22 + burstBoost) * p.depth;
          // Radial push + tangential vortex swirl
          const nx = dx / dist;
          const ny = dy / dist;
          rx += nx * force - ny * force * 0.55;
          ry += ny * force + nx * force * 0.55;
        }

        rendered.push({ rx, ry, p, nearFactor });
      }

      // Draw luminous constellation filaments around cursor
      if (pointer.active) {
        ctx.lineWidth = 1;
        for (let i = 0; i < rendered.length; i++) {
          const a = rendered[i];
          if (a.nearFactor <= 0.08) continue;

          // Filament from particle to pointer
          const ptrAlpha = a.nearFactor * 0.36;
          ctx.strokeStyle = `rgba(254, 44, 2, ${ptrAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.rx, a.ry);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();

          // Short filaments between bright neighbor embers
          for (let j = i + 1; j < rendered.length; j++) {
            const b = rendered[j];
            if (b.nearFactor <= 0.14) continue;
            const d = Math.hypot(a.rx - b.rx, a.ry - b.ry);
            if (d < 115) {
              const lineAlpha = (1 - d / 115) * Math.min(a.nearFactor, b.nearFactor) * 0.42;
              ctx.strokeStyle = `rgba(255, 118, 60, ${lineAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.rx, a.ry);
              ctx.lineTo(b.rx, b.ry);
              ctx.stroke();
            }
          }
        }
      }

      // Draw particles with additive bloom feel
      for (let i = 0; i < rendered.length; i++) {
        const { rx, ry, p, nearFactor } = rendered[i];
        const flicker = 0.78 + 0.22 * Math.sin(tick * 3.2 + p.phase);
        const radius = p.baseSize * (1 + nearFactor * 1.15);
        const alpha = Math.min(1, (p.alpha + nearFactor * 0.48) * flicker);

        // Soft outer ember halo for closer or hovered particles
        if (p.depth > 0.55 || nearFactor > 0.1) {
          ctx.fillStyle = `rgba(${p.color}, ${(alpha * 0.24).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(rx, ry, radius * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }

        // Crisp bright core
        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(rx, ry, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={sectionRef}
      className="pointer-events-none absolute inset-0 overflow-hidden ember-fallback-bg"
      aria-hidden="true"
    >
      {/* Layer 1: ThreeUI EmberStorm with smooth pointer + scroll parallax */}
      <div
        ref={shaderLayerRef}
        className="absolute inset-0 will-change-transform"
        style={{ transform: "translate3d(0px, 0px, 0px) scale(1.14)" }}
      >
        <ViewportGate eager className="absolute inset-0">
          <ThreeEmberStorm
            mode="dark"
            hue={-3}
            saturation={1.35}
            brightness={1.45}
            className="h-full w-full"
          />
        </ViewportGate>
      </div>

      {/* Layer 2: Volumetric pointer-tracking ember light */}
      <div
        ref={glowLayerRef}
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: 0.62,
          background:
            "radial-gradient(560px circle at 50% 42%, rgba(254, 44, 2, 0.22), rgba(255, 110, 50, 0.08) 40%, rgba(0, 0, 0, 0) 72%)",
        }}
      />

      {/* Layer 3: Multi-depth interactive parallax ember & constellation canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
      />

      {/* Gentle central text readability cushion + smooth bottom canvas transition */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(48% 36% at 50% 44%, rgba(15,13,13,0.42) 0%, rgba(15,13,13,0.12) 62%, rgba(15,13,13,0.38) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-44"
        style={{
          background:
            "linear-gradient(180deg, rgba(15,13,13,0) 0%, rgba(15,13,13,0.72) 62%, #0f0d0d 100%)",
        }}
      />
    </div>
  );
}

export function LanguageGlyphSphere() {
  return (
    <ViewportGate
      className="relative h-full w-full overflow-hidden rounded-[12px] bg-[#08090a]"
      fallback={
        <div className="flex h-full w-full items-center justify-center bg-[#08090a]">
          <div className="h-52 w-52 rounded-full border border-white/10 bg-[radial-gradient(circle_at_35%_35%,rgba(254,44,2,0.22),rgba(255,255,255,0.03)_55%,transparent_75%)]" />
        </div>
      }
    >
      <ThreeBallStudy
        mode="dark"
        scale={1.04}
        opacity={0.98}
        hue={0}
        saturation={1}
        brightness={1.12}
        className="h-full w-full"
      />
    </ViewportGate>
  );
}

export type DiagnosticsVariant = "layers" | "nodes" | "flow";

export function LocalPipelineStage({
  variant,
}: {
  variant: DiagnosticsVariant;
}) {
  return (
    <ViewportGate
      className="relative h-full w-full overflow-hidden rounded-[12px] bg-[#060606]"
      fallback={
        <div className="flex h-full w-full items-center justify-center bg-[#060606]">
          <div className="h-40 w-40 rounded-full border border-white/10 bg-[radial-gradient(circle,rgba(254,44,2,0.2),transparent_70%)]" />
        </div>
      }
    >
      <ThreeDiagnosticsPanel
        key={variant}
        variant={variant}
        mode="dark"
        speed={0.95}
        opacity={0.98}
        hue={-118}
        saturation={1.25}
        brightness={1.22}
        className="h-full w-full"
      />
    </ViewportGate>
  );
}
