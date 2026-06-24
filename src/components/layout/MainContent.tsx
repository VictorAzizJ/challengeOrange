"use client";

import { usePathname } from "next/navigation";
import { isTrackRoom } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function MainContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className={cn(!isTrackRoom(pathname) && "pt-[4.75rem]")}>
      {children}
    </div>
  );
}
