"use client";

import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { MEMORY_FRAGMENTS } from "./memoryFragments";

interface Particle {
  angle: number;
  radius: number;
  height: number;
  size: number;
  opacity: number;
  color: string;
  speed: number;
  wobble: number;
}

const PARTICLE_COLORS = [
  "rgba(194, 89, 10, 0.55)",
  "rgba(212, 165, 165, 0.45)",
  "rgba(123, 184, 201, 0.5)",
  "rgba(245, 230, 200, 0.4)",
  "rgba(250, 247, 242, 0.35)",
];

const PARTICLE_COUNT = 180;
const REVEAL_RADIUS = 0.18;
const SCATTER_RADIUS = 0.14;

function createParticles(): Particle[] {
  return Array.from({ length: PARTICLE_COUNT }, () => ({
    angle: Math.random() * Math.PI * 2,
    radius: 0.05 + Math.random() * 0.35,
    height: Math.random(),
    size: 1 + Math.random() * 2.5,
    opacity: 0.2 + Math.random() * 0.5,
    color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
    speed: 0.003 + Math.random() * 0.006,
    wobble: Math.random() * Math.PI * 2,
  }));
}

function distance(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  aspect: number,
) {
  const dx = (x1 - x2) * aspect;
  const dy = y1 - y2;
  return Math.sqrt(dx * dx + dy * dy);
}

export function MemoryCloud() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxBackRef = useRef<HTMLDivElement>(null);
  const parallaxMidRef = useRef<HTMLDivElement>(null);
  const fragmentRefs = useRef<Map<string, HTMLParagraphElement>>(new Map());
  const particlesRef = useRef<Particle[]>(createParticles());
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const animationRef = useRef<number | null>(null);
  const timeRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const setFragmentRef = useCallback(
    (id: string) => (el: HTMLParagraphElement | null) => {
      if (el) {
        fragmentRefs.current.set(id, el);
      } else {
        fragmentRefs.current.delete(id);
      }
    },
    [],
  );

  useEffect(() => {
    setIsTouchDevice(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const updateFragments = (width: number, height: number, aspect: number) => {
      const pointer = pointerRef.current;

      MEMORY_FRAGMENTS.forEach((fragment) => {
        const el = fragmentRefs.current.get(fragment.id);
        if (!el) return;

        const dist = distance(
          pointer.x,
          pointer.y,
          fragment.x,
          fragment.y,
          aspect,
        );
        const shouldReveal =
          pointer.active && dist < REVEAL_RADIUS + fragment.depth * 0.08;

        const targetOpacity = shouldReveal
          ? Math.max(0, 1 - dist / (REVEAL_RADIUS + 0.05))
          : 0;
        const driftX = (pointer.x - 0.5) * fragment.depth * 40;
        const driftY = (pointer.y - 0.5) * fragment.depth * 30;

        gsap.to(el, {
          opacity: targetOpacity,
          x: driftX,
          y: driftY,
          duration: 0.8,
          ease: "power2.out",
          overwrite: true,
        });
      });

      if (parallaxBackRef.current) {
        gsap.to(parallaxBackRef.current, {
          x: (pointer.x - 0.5) * -24,
          y: (pointer.y - 0.5) * -16,
          duration: 1.2,
          ease: "power2.out",
          overwrite: true,
        });
      }

      if (parallaxMidRef.current) {
        gsap.to(parallaxMidRef.current, {
          x: (pointer.x - 0.5) * -48,
          y: (pointer.y - 0.5) * -32,
          duration: 1,
          ease: "power2.out",
          overwrite: true,
        });
      }
    };

    const draw = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      const aspect = width / height;
      timeRef.current += 0.016;

      ctx.clearRect(0, 0, width, height);

      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#c2590a");
      gradient.addColorStop(0.35, "#d4a5a5");
      gradient.addColorStop(0.65, "#7bb8c9");
      gradient.addColorStop(1, "#2a1f18");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      const pointer = pointerRef.current;
      const cx = width * 0.5;

      particlesRef.current.forEach((particle) => {
        particle.angle += particle.speed;
        particle.wobble += 0.02;
        particle.height += 0.0012;
        if (particle.height > 1) {
          particle.height = 0;
          particle.radius = 0.05 + Math.random() * 0.35;
        }

        const spiralRadius =
          particle.radius * (1 - particle.height * 0.6) * Math.min(width, height);
        const wobbleOffset = Math.sin(particle.wobble) * 8;
        let px =
          cx +
          Math.cos(particle.angle + particle.height * Math.PI * 2) *
            spiralRadius +
          wobbleOffset;
        let py = height * (1 - particle.height * 0.85) + wobbleOffset * 0.5;

        const normX = px / width;
        const normY = py / height;

        if (pointer.active) {
          const dist = distance(
            pointer.x,
            pointer.y,
            normX,
            normY,
            aspect,
          );
          if (dist < SCATTER_RADIUS) {
            const force = (1 - dist / SCATTER_RADIUS) * 60;
            const angle = Math.atan2(normY - pointer.y, (normX - pointer.x) * aspect);
            px += Math.cos(angle) * force;
            py += Math.sin(angle) * force;
          }
        }

        ctx.beginPath();
        ctx.arc(px, py, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.opacity * (0.5 + particle.height * 0.5);
        ctx.fill();
      });

      ctx.globalAlpha = 1;

      if (pointer.active) {
        const glowX = pointer.x * width;
        const glowY = pointer.y * height;
        const glow = ctx.createRadialGradient(
          glowX,
          glowY,
          0,
          glowX,
          glowY,
          Math.min(width, height) * 0.22,
        );
        glow.addColorStop(0, "rgba(250, 247, 242, 0.18)");
        glow.addColorStop(0.5, "rgba(194, 89, 10, 0.08)");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      updateFragments(width, height, aspect);
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      observer.disconnect();
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [prefersReducedMotion]);

  const updatePointer = useCallback(
    (clientX: number, clientY: number, active: boolean) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      pointerRef.current = {
        x: (clientX - rect.left) / rect.width,
        y: (clientY - rect.top) / rect.height,
        active,
      };
    },
    [],
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      updatePointer(event.clientX, event.clientY, pointerRef.current.active);
    },
    [prefersReducedMotion, updatePointer],
  );

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      pointerRef.current.active = true;
      updatePointer(event.clientX, event.clientY, true);
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    [prefersReducedMotion, updatePointer],
  );

  const handlePointerUp = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      pointerRef.current.active = false;
      updatePointer(event.clientX, event.clientY, false);
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    },
    [prefersReducedMotion, updatePointer],
  );

  const handlePointerLeave = useCallback(() => {
    if (prefersReducedMotion) return;
    pointerRef.current.active = false;
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div className="space-y-6">
        <div
          className="vignette aspect-[4/3] w-full rounded-sm md:aspect-[16/9]"
          style={{
            background:
              "linear-gradient(155deg, #c2590a 0%, #7bb8c9 55%, #3d2b1f 100%)",
          }}
          aria-hidden="true"
        />
        <ul className="grid gap-3 sm:grid-cols-2" aria-label="Memory fragments">
          {MEMORY_FRAGMENTS.map((fragment) => (
            <li
              key={fragment.id}
              className="rounded-sm border border-ink/8 bg-paper px-4 py-3"
            >
              <p className="font-display text-sm italic text-deep-brown/80">
                {fragment.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        className={cn(
          "vignette relative aspect-[4/3] w-full touch-none overflow-hidden rounded-sm md:aspect-[16/9]",
          "cursor-crosshair select-none",
        )}
        role="application"
        aria-label="Memory cloud — drag or hold to reveal hidden fragments"
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
      >
        <div
          ref={parallaxBackRef}
          className="pointer-events-none absolute inset-[-10%] opacity-40"
          style={{
            background:
              "radial-gradient(ellipse at 30% 40%, rgba(194,89,10,0.35) 0%, transparent 55%), radial-gradient(ellipse at 70% 60%, rgba(123,184,201,0.3) 0%, transparent 50%)",
          }}
          aria-hidden="true"
        />

        <div
          ref={parallaxMidRef}
          className="pointer-events-none absolute inset-[-5%] opacity-25"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(245,230,200,0.4) 0%, transparent 45%)",
          }}
          aria-hidden="true"
        />

        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
          style={{
            backgroundImage: "url(/textures/grain.svg)",
            backgroundSize: "200px 200px",
          }}
          aria-hidden="true"
        />

        {MEMORY_FRAGMENTS.map((fragment) => (
          <p
            key={fragment.id}
            ref={setFragmentRef(fragment.id)}
            className="pointer-events-none absolute max-w-[11rem] font-display text-sm leading-snug italic text-paper/90 drop-shadow-[0_1px_8px_rgba(26,26,26,0.5)] sm:max-w-[14rem] sm:text-base"
            style={{
              left: `${fragment.x * 100}%`,
              top: `${fragment.y * 100}%`,
              transform: "translate(-50%, -50%)",
              opacity: 0,
            }}
            aria-hidden="true"
          >
            {fragment.text}
          </p>
        ))}
      </div>

      <p className="text-center text-caption text-ink/35">
        {isTouchDevice
          ? "Press and hold, then move through the cloud"
          : "Click and drag through the weather"}
      </p>
    </div>
  );
}
