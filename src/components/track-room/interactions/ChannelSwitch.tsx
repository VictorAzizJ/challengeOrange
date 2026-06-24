"use client";

import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { useCallback, useRef } from "react";
import { cn } from "@/lib/utils";
import { CHANNELS } from "./channels";
import { useChannel } from "./ChannelContext";

function RemoteButton({
  label,
  isActive,
  onClick,
  className,
  ariaLabel,
  variant = "default",
}: {
  label: string;
  isActive?: boolean;
  onClick: () => void;
  className?: string;
  ariaLabel: string;
  variant?: "default" | "ps1";
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleClick = useCallback(() => {
    if (!prefersReducedMotion && buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        { scale: 0.92 },
        { scale: 1, duration: 0.25, ease: "back.out(2)" },
      );
    }
    onClick();
  }, [onClick, prefersReducedMotion]);

  if (variant === "ps1") {
    return (
      <button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel}
        aria-pressed={isActive}
        className={cn("ps1-btn", isActive && "active", className)}
      >
        {label}
      </button>
    );
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      aria-pressed={isActive}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-sm border text-xs font-medium tracking-wider transition-colors",
        isActive
          ? "border-orange-burn bg-orange-burn text-champagne shadow-[0_0_12px_rgba(194,89,10,0.4)]"
          : "border-ink/15 bg-paper text-ink/70 hover:border-orange-burn/40 hover:text-ink",
        className,
      )}
    >
      {label}
    </button>
  );
}

interface ChannelSwitchProps {
  variant?: "default" | "ps1";
  layout?: "default" | "hero";
}

export function ChannelSwitch({
  variant = "default",
  layout = "default",
}: ChannelSwitchProps) {
  const {
    channel,
    channelId,
    isPowered,
    setChannel,
    channelUp,
    channelDown,
    togglePower,
  } = useChannel();
  const remoteRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isPs1 = variant === "ps1";
  const isHero = layout === "hero";

  const animateChannelChange = useCallback(() => {
    if (prefersReducedMotion || !screenRef.current) return;

    gsap.fromTo(
      screenRef.current,
      { opacity: 0.3, filter: "blur(4px)" },
      { opacity: 1, filter: "blur(0px)", duration: 0.5, ease: "power2.out" },
    );

    if (remoteRef.current) {
      gsap.fromTo(
        remoteRef.current,
        { x: -2 },
        { x: 0, duration: 0.15, ease: "power1.out" },
      );
    }
  }, [prefersReducedMotion]);

  const handleSetChannel = useCallback(
    (id: number) => {
      setChannel(id);
      animateChannelChange();
    },
    [setChannel, animateChannelChange],
  );

  const handleChannelUp = useCallback(() => {
    channelUp();
    animateChannelChange();
  }, [channelUp, animateChannelChange]);

  const handleChannelDown = useCallback(() => {
    channelDown();
    animateChannelChange();
  }, [channelDown, animateChannelChange]);

  const handleTogglePower = useCallback(() => {
    togglePower();
    if (!prefersReducedMotion && screenRef.current) {
      gsap.to(screenRef.current, {
        opacity: isPowered ? 0.2 : 1,
        duration: 0.4,
      });
    }
  }, [togglePower, isPowered, prefersReducedMotion]);

  const broadcastPanel = isHero && isPs1 ? (
    <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
      <p className="font-ps1 text-[0.4rem] uppercase tracking-widest text-white/40">
        Broadcast
      </p>
      <p className="font-ps1 text-[0.55rem] leading-relaxed text-white">
        {isPowered ? channel.name : "Screen Off"}
      </p>
      <p className="text-xs leading-relaxed text-white/60">
        {isPowered
          ? channel.description
          : "The dial rests. Press power to tune back in."}
      </p>
      {isPowered && (
        <div className="flex flex-wrap items-center gap-2 pt-1" aria-hidden="true">
          {channel.colorMood.map((color) => (
            <span
              key={color}
              className="h-4 w-4 border border-white/20"
              style={{ backgroundColor: color }}
            />
          ))}
          <span className="text-[0.6rem] uppercase tracking-wider text-white/30">
            static {(channel.staticIntensity * 100).toFixed(0)}%
          </span>
        </div>
      )}
    </div>
  ) : (
    <div className="flex-1 space-y-3">
      <p className="text-caption text-ink/40">Current Broadcast</p>
      <p className="font-display text-display-sm text-ink">
        {isPowered ? channel.name : "Screen Off"}
      </p>
      <p className="text-body-lg leading-relaxed text-deep-brown/70">
        {isPowered
          ? channel.description
          : "The dial rests. Press power to tune back in."}
      </p>

      {isPowered && (
        <div className="flex flex-wrap gap-2 pt-2" aria-hidden="true">
          {channel.colorMood.map((color) => (
            <span
              key={color}
              className="h-8 w-8 rounded-sm border border-ink/8 shadow-sm"
              style={{ backgroundColor: color }}
            />
          ))}
          <span className="flex items-center text-caption text-ink/30">
            static {(channel.staticIntensity * 100).toFixed(0)}%
          </span>
        </div>
      )}
    </div>
  );

  const remoteShellClass = isPs1
    ? cn(
        "ps1-remote w-full p-5 md:p-6",
        isHero ? "max-w-[280px] lg:max-w-[300px]" : "max-w-[220px]",
      )
    : "w-full max-w-[220px] shrink-0 rounded-md border border-ink/10 bg-gradient-to-b from-tv-gray/30 to-ink/5 p-5 shadow-[0_12px_40px_-16px_rgba(26,26,26,0.25)]";

  const lcdClass = isPs1
    ? "ps1-remote-lcd mb-5 px-3 py-3 text-center"
    : "mb-5 rounded-sm border border-ink/10 bg-ink px-3 py-2 text-center";

  return (
    <div
      className={cn(
        isHero && isPs1
          ? "flex flex-col items-center"
          : "flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-12",
      )}
    >
      <div
        ref={remoteRef}
        className={cn(remoteShellClass, "shrink-0")}
        role="group"
        aria-label="Television remote control"
      >
        {isPs1 && (
          <p className="font-ps1 mb-4 text-center text-[0.4rem] tracking-widest text-white/50">
            REMOTE
          </p>
        )}

        <div
          ref={screenRef}
          className={lcdClass}
          aria-live="polite"
        >
          <p
            className={cn(
              isPs1
                ? "text-[0.35rem] uppercase tracking-widest text-cyan-300/60"
                : "text-caption text-champagne/50",
            )}
          >
            Signal
          </p>
          <p
            className={cn(
              isPs1
                ? "font-ps1 mt-1 text-[0.7rem] tracking-wider text-cyan-200"
                : "font-display text-lg tracking-wider text-champagne",
            )}
          >
            {isPowered ? `CH ${channel.label}` : "OFF"}
          </p>
          {isPowered && (
            <p
              className={cn(
                "mt-0.5 tracking-wide",
                isPs1
                  ? "text-[0.35rem] text-cyan-300/70"
                  : "text-[0.65rem] text-champagne/60",
              )}
            >
              {channel.name}
            </p>
          )}
        </div>

        <div className="mb-4 flex justify-center">
          <RemoteButton
            label="PWR"
            isActive={!isPowered}
            onClick={handleTogglePower}
            ariaLabel={isPowered ? "Turn off television" : "Turn on television"}
            variant={variant}
            className={cn(
              isPs1 ? "h-8 w-20 text-[0.4rem]" : "h-8 w-16 text-[0.65rem]",
              isPs1 && !isPowered && "power-off",
            )}
          />
        </div>

        <div className="mb-4 flex items-center justify-center gap-3">
          <RemoteButton
            label="▼"
            onClick={handleChannelDown}
            ariaLabel="Channel down"
            variant={variant}
            className={isPs1 ? "h-8 w-14 text-[0.45rem]" : "h-8 w-12"}
          />
          <RemoteButton
            label="▲"
            onClick={handleChannelUp}
            ariaLabel="Channel up"
            variant={variant}
            className={isPs1 ? "h-8 w-14 text-[0.45rem]" : "h-8 w-12"}
          />
        </div>

        <div className={cn("grid grid-cols-5 gap-2", isPs1 && "gap-1.5")}>
          {CHANNELS.map((ch) => (
            <RemoteButton
              key={ch.id}
              label={ch.label}
              isActive={isPowered && channelId === ch.id}
              onClick={() => handleSetChannel(ch.id)}
              ariaLabel={`Switch to channel ${ch.label}, ${ch.name}`}
              variant={variant}
              className={
                isPs1 ? "h-9 w-full text-[0.35rem]" : "h-9 w-full text-[0.6rem]"
              }
            />
          ))}
        </div>

        <p
          className={cn(
            "mt-4 text-center uppercase tracking-widest",
            isPs1
              ? "font-ps1 text-[0.35rem] text-white/30"
              : "text-[0.6rem] text-ink/30",
          )}
        >
          Channel Orange
        </p>

        {isHero && isPs1 && broadcastPanel}
      </div>

      {!isHero && broadcastPanel}
    </div>
  );
}
