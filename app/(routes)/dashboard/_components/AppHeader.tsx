"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MENU_OPTIONS = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "History", path: "/history" },
  { id: 3, name: "Pricing", path: "/pricing" },
  { id: 4, name: "Profile", path: "/profile" },
];

const AppHeader = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200/80 bg-white/70 backdrop-blur-md dark:border-neutral-800/80 dark:bg-neutral-950/70">
      {/* Thin accent line at the very top */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          <div className="size-8 rounded-full bg-gradient-to-br from-white via-blue-100 to-blue-400 shadow-sm ring-1 ring-blue-500/30" />
          {/* span, not h1: the page already has one h1 */}
          <span className="text-lg font-bold tracking-tight text-slate-700 md:text-xl dark:text-slate-200">
            Pearl<span className="text-blue-500">Desk</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {MENU_OPTIONS.map((option) => {
            const active = isActive(option.path);
            return (
              <Link
                key={option.id}
                href={option.path}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                  active
                    ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-slate-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-slate-100",
                )}
              >
                {option.name}
              </Link>
            );
          })}
        </nav>

        {/* Right side: CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            className="hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md md:inline-flex"
          >
            <Link href="/dashboard">Talk to the Assistant</Link>
          </Button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-md text-slate-700 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:hidden dark:text-slate-200 dark:hover:bg-neutral-900"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "grid transition-all duration-300 md:hidden",
          open
            ? "grid-rows-[1fr] border-t border-neutral-200 dark:border-neutral-800"
            : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 py-3">
            {MENU_OPTIONS.map((option) => {
              const active = isActive(option.path);
              return (
                <Link
                  key={option.id}
                  href={option.path}
                  tabIndex={open ? 0 : -1}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
                    active
                      ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                      : "text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900",
                  )}
                >
                  {option.name}
                </Link>
              );
            })}
            <Button asChild className="mt-2 w-full" tabIndex={open ? 0 : -1}>
              <Link href="/dashboard">Talk to the Assistant</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
