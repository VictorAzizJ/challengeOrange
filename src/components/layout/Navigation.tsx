"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isTrackRoom } from "@/lib/routes";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Lobby" },
  { href: "/album-map", label: "Album" },
  { href: "/themes", label: "Themes" },
  { href: "/objects", label: "Objects" },
  { href: "/guestbook", label: "Guestbook" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export function Navigation() {
  const pathname = usePathname();

  if (isTrackRoom(pathname)) {
    return null;
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/5 bg-paper/80 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4"
        aria-label="Exhibition navigation"
      >
        <Link
          href="/"
          className="group flex min-w-0 flex-col gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          <span className="text-caption truncate text-orange-burn transition-colors group-hover:text-orange-sunset">
            Exhibition
          </span>
          <span className="font-display truncate text-sm tracking-wide text-ink transition-colors group-hover:text-deep-brown md:text-base">
            No Signal Still Feeling
          </span>
        </Link>

        <ul className="flex shrink-0 items-center gap-0.5 overflow-x-auto sm:gap-2">
          {navItems.map(({ href, label }) => {
            const active = isActive(pathname, href);

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-caption block whitespace-nowrap rounded-sm px-2 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:px-3",
                    active
                      ? "bg-orange-burn/10 text-orange-burn"
                      : "text-ink/60 hover:bg-ink/5 hover:text-ink",
                  )}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
