"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { useChannel } from "./ChannelContext";

export function RoomAtmosphere({ children }: { children: ReactNode }) {
  const { channel, isPowered } = useChannel();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const targetBg = isPowered ? channel.atmosphereBg : "#f5f3f0";

    if (prefersReducedMotion) {
      el.style.backgroundColor = targetBg;
      return;
    }

    gsap.to(el, {
      backgroundColor: targetBg,
      duration: 0.8,
      ease: "power2.inOut",
    });
  }, [channel.atmosphereBg, isPowered, prefersReducedMotion]);

  return (
    <div ref={wrapperRef} className="min-h-full transition-none">
      {children}
    </div>
  );
}
