"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CHANNELS,
  DEFAULT_CHANNEL,
  getChannelById,
  type ChannelPreset,
} from "./channels";

interface ChannelContextValue {
  channel: ChannelPreset;
  channelId: number;
  isPowered: boolean;
  setChannel: (id: number) => void;
  channelUp: () => void;
  channelDown: () => void;
  togglePower: () => void;
}

const ChannelContext = createContext<ChannelContextValue | null>(null);

export function ChannelProvider({ children }: { children: ReactNode }) {
  const [channelId, setChannelId] = useState(DEFAULT_CHANNEL.id);
  const [isPowered, setIsPowered] = useState(true);

  const setChannel = useCallback((id: number) => {
    const clamped = Math.max(0, Math.min(CHANNELS.length - 1, id));
    setChannelId(clamped);
    setIsPowered(true);
  }, []);

  const channelUp = useCallback(() => {
    setChannelId((prev) => (prev >= CHANNELS.length - 1 ? 0 : prev + 1));
    setIsPowered(true);
  }, []);

  const channelDown = useCallback(() => {
    setChannelId((prev) => (prev <= 0 ? CHANNELS.length - 1 : prev - 1));
    setIsPowered(true);
  }, []);

  const togglePower = useCallback(() => {
    setIsPowered((prev) => !prev);
  }, []);

  const value = useMemo<ChannelContextValue>(
    () => ({
      channel: getChannelById(channelId),
      channelId,
      isPowered,
      setChannel,
      channelUp,
      channelDown,
      togglePower,
    }),
    [channelId, isPowered, setChannel, channelUp, channelDown, togglePower],
  );

  return (
    <ChannelContext.Provider value={value}>{children}</ChannelContext.Provider>
  );
}

export function useChannel() {
  const ctx = useContext(ChannelContext);
  if (!ctx) {
    throw new Error("useChannel must be used within a ChannelProvider");
  }
  return ctx;
}
