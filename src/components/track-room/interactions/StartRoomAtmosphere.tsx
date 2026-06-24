"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useChannel } from "./ChannelContext";

const PS1_ATMOSPHERE: Record<number, string> = {
  0: "#0a0a14",
  1: "#120a08",
  2: "#080a12",
  3: "#0c0c10",
  4: "#140808",
};

function getPs1Background(channelId: number, isPowered: boolean) {
  if (!isPowered) return "#050508";
  return PS1_ATMOSPHERE[channelId] ?? "#06093b";
}

export function StartRoomAtmosphere({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { channelId, isPowered } = useChannel();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const targetBg = getPs1Background(channelId, isPowered);

    if (prefersReducedMotion) {
      el.style.backgroundColor = targetBg;
      return;
    }

    gsap.to(el, {
      backgroundColor: targetBg,
      duration: 0.8,
      ease: "power2.inOut",
    });
  }, [channelId, isPowered, prefersReducedMotion]);

  return (
    <div
      ref={wrapperRef}
      className={cn(
        "min-h-full bg-[#06093b] transition-none",
        className,
      )}
    >
      {children}
    </div>
  );
}
