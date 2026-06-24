"use client";

import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import type { Track } from "@/data/tracks";
import { cn } from "@/lib/utils";
import { useChannel } from "./ChannelContext";

interface BroadcastMoodPlateProps {
  track: Track;
  className?: string;
  variant?: "default" | "crt";
}

function buildGradient(colors: string[]) {
  if (colors.length === 0) {
    return "linear-gradient(135deg, #b8b5b0 0%, #e8782a 50%, #1a1a1a 100%)";
  }
  if (colors.length === 1) {
    return `linear-gradient(135deg, ${colors[0]} 0%, ${colors[0]} 100%)`;
  }

  const stops = colors
    .map((color, index) => {
      const percent = (index / (colors.length - 1)) * 100;
      return `${color} ${percent}%`;
    })
    .join(", ");

  return `linear-gradient(145deg, ${stops})`;
}

export function BroadcastMoodPlate({
  track,
  className,
  variant = "default",
}: BroadcastMoodPlateProps) {
  const isCrt = variant === "crt";
  const { channel, isPowered } = useChannel();
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);
  const staticOverlayRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const intensityRef = useRef(channel.staticIntensity);
  const poweredRef = useRef(isPowered);

  useEffect(() => {
    intensityRef.current = isPowered ? channel.staticIntensity : 0;
    poweredRef.current = isPowered;
  }, [channel.staticIntensity, isPowered]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const drawStatic = () => {
      if (!poweredRef.current) {
        ctx.fillStyle = "#0a0a0a";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        return;
      }

      const w = canvas.width;
      const h = canvas.height;
      const imageData = ctx.createImageData(w, h);
      const data = imageData.data;
      const alpha = intensityRef.current;

      for (let i = 0; i < data.length; i += 4) {
        const value = Math.random() * 255;
        data[i] = value;
        data[i + 1] = value;
        data[i + 2] = value;
        data[i + 3] = alpha * 255;
      }

      ctx.putImageData(imageData, 0, 0);
    };

    const animate = () => {
      drawStatic();
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      observer.disconnect();
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const targets = {
      glowOpacity: channel.glowOpacity,
      staticIntensity: channel.staticIntensity,
    };

    gsap.to(targets, {
      glowOpacity: channel.glowOpacity,
      staticIntensity: isPowered ? channel.staticIntensity : 0,
      duration: 0.7,
      ease: "power2.inOut",
      onUpdate: () => {
        intensityRef.current = targets.staticIntensity;
        if (glowRef.current) {
          glowRef.current.style.opacity = String(targets.glowOpacity);
        }
      },
    });

    if (gradientRef.current) {
      gsap.to(gradientRef.current, {
        background: buildGradient(channel.colorMood),
        duration: 0.9,
        ease: "power2.inOut",
      });
    }

    if (staticOverlayRef.current) {
      gsap.to(staticOverlayRef.current, {
        opacity: isPowered ? 1 : 0,
        duration: 0.5,
      });
    }
  }, [channel, isPowered, prefersReducedMotion]);

  const gradient = buildGradient(channel.colorMood);

  return (
    <figure
      className={cn("relative w-full overflow-hidden", className)}
      aria-label={`Broadcast mood plate for ${track.title}`}
      aria-live="polite"
    >
      <div
        className={cn(
          "vignette w-full bg-ink",
          isCrt ? "aspect-[4/3] h-full" : "aspect-[16/10] md:aspect-[21/9]",
        )}
      >
        {!isPowered ? (
          <div
            className="absolute inset-0 bg-ink"
            aria-hidden="true"
          />
        ) : prefersReducedMotion ? (
          <div
            ref={gradientRef}
            className="absolute inset-0"
            style={{ background: gradient }}
            aria-hidden="true"
          />
        ) : (
          <div
            ref={gradientRef}
            className="absolute inset-[-15%]"
            style={{ background: gradient }}
            aria-hidden="true"
          />
        )}

        {!prefersReducedMotion && (
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
            aria-hidden="true"
          />
        )}

        <div
          ref={staticOverlayRef}
          className="pointer-events-none absolute inset-0 opacity-[0.15] mix-blend-screen"
          style={{
            backgroundImage: "url(/textures/grain.svg)",
            backgroundSize: "128px 128px",
          }}
          aria-hidden="true"
        />

        <div
          ref={glowRef}
          className="pointer-events-none absolute inset-0 transition-none"
          style={{
            background: `radial-gradient(ellipse at 50% 60%, ${channel.glowColor} 0%, transparent 65%)`,
            opacity: isPowered ? channel.glowOpacity : 0,
          }}
          aria-hidden="true"
        />

        {!prefersReducedMotion && isPowered && (
          <motion.div
            className="pointer-events-none absolute inset-0"
            animate={{ opacity: [0.02, 0.06, 0.02] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{
              background:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
            }}
            aria-hidden="true"
          />
        )}

        {isPowered && (
          <div
            className={cn(
              "pointer-events-none absolute bottom-3 left-3",
              isCrt ? "md:bottom-4 md:left-4" : "md:bottom-6 md:left-6",
            )}
          >
            <p
              className={cn(
                isCrt
                  ? "font-[family-name:var(--font-ps1-pixel)] text-[0.35rem] uppercase tracking-wider text-champagne/80 md:text-[0.4rem]"
                  : "text-caption text-champagne/70",
              )}
            >
              CH {channel.label} — {channel.name}
            </p>
          </div>
        )}
      </div>

      <figcaption className="sr-only">
        TV static broadcast visualization for {track.title}, channel{" "}
        {channel.name}
      </figcaption>
    </figure>
  );
}
