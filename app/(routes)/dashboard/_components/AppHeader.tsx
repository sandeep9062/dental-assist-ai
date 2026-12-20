"use client";

import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CreditCard,
  History,
  LayoutDashboard,
  Menu,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AddNewSession from "./AddNewSession";
import ProfileMenu from "@/components/ProfileMenu";
import { UserDetailContext } from "@/context/UserDetailContext";

const MENU_OPTIONS: {
  id: number;
  name: string;
  path: string;
  icon: LucideIcon;
}[] = [
  { id: 1, name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { id: 2, name: "History", path: "/history", icon: History },
  { id: 3, name: "Pricing", path: "/pricing", icon: CreditCard },
  { id: 4, name: "Profile", path: "/profile", icon: User },
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07832] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950";

const AppHeader = () => {
  const { userDetail, signOut } = useContext(UserDetailContext);

  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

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

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Close the mobile menu if the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Show a hairline + soft shadow only once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Backdrop for the mobile menu (sibling of the header so the header's
          backdrop-filter doesn't break `fixed` positioning) */}
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[2px] transition-opacity duration-300 motion-reduce:transition-none md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <header
        className={cn(
          "sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-xl transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none dark:bg-neutral-950/80",
          scrolled || open
            ? "border-neutral-200 shadow-[0_1px_12px_-4px_rgba(15,23,42,0.12)] dark:border-neutral-800"
            : "border-transparent",
        )}
      >
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 md:grid-cols-[1fr_auto_1fr] md:px-6">
          {/* Logo */}
          <Link
            href="/"
            aria-label="PearlDesk home"
            className={cn(
              "flex w-fit items-center gap-2.5 rounded-lg",
              FOCUS_RING,
            )}
          >
            {/* Pearl mark */}
            <span
              aria-hidden
              className="relative size-8 shrink-0 rounded-full bg-[radial-gradient(circle_at_30%_26%,#ffffff_0%,#fff4ea_38%,#f7cfb0_72%,#F07832_135%)] shadow-[inset_0_-2px_5px_rgba(240,120,50,0.35),0_1px_3px_rgba(15,23,42,0.18)] ring-1 ring-[#F07832]/25"
            >
              <span className="absolute left-[24%] top-[18%] size-2 rounded-full bg-white/90 blur-[1px]" />
            </span>
            {/* span, not h1: the page already has one h1 */}
            <span className="text-lg font-bold tracking-tight text-slate-800 md:text-xl dark:text-slate-100">
              Pearl<span className="text-[#F07832]">Desk</span>
            </span>
          </Link>

          {/* Desktop nav: active tab sits on the header's bottom edge */}
          <nav
            aria-label="Main"
            className="hidden h-full items-stretch gap-1 md:flex"
          >
            {MENU_OPTIONS.map((option) => {
              const active = isActive(option.path);
              return (
                <Link
                  key={option.id}
                  href={option.path}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex items-center rounded-md px-3.5 text-sm font-medium transition-colors motion-reduce:transition-none",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F07832]",
                    active
                      ? "text-slate-900 dark:text-white"
                      : "text-neutral-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white",
                  )}
                >
                  {option.name}
                  {active && (
                    <span
                      aria-hidden
                      className="absolute inset-x-3.5 -bottom-px h-0.5 rounded-full bg-[#F07832]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right side: CTA, profile, mobile toggle */}
          <div className="flex items-center justify-self-end gap-2 sm:gap-3">
            <div className="hidden shrink-0 sm:block">
              <AddNewSession />
            </div>

            {userDetail && (
              <ProfileMenu
                name={userDetail.name}
                email={userDetail.email}
                imageUrl={userDetail.image}
                onSignOut={signOut}
              />
            )}

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "inline-flex size-10 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-neutral-100 motion-reduce:transition-none md:hidden dark:text-slate-200 dark:hover:bg-neutral-900",
                FOCUS_RING,
              )}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu: collapses to height 0 and is hidden from keyboard and
            screen readers while closed */}
        <div
          id="mobile-menu"
          className={cn(
            "absolute inset-x-0 top-full grid border-b border-neutral-200 bg-white/95 backdrop-blur-xl transition-[grid-template-rows,visibility] duration-300 motion-reduce:transition-none md:hidden dark:border-neutral-800 dark:bg-neutral-950/95",
            open
              ? "visible grid-rows-[1fr] shadow-lg"
              : "invisible grid-rows-[0fr] border-b-0",
          )}
        >
          <div className="overflow-hidden">
            <nav aria-label="Mobile" className="flex flex-col gap-1 p-3">
              {MENU_OPTIONS.map((option) => {
                const active = isActive(option.path);
                const Icon = option.icon;
                return (
                  <Link
                    key={option.id}
                    href={option.path}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium transition-colors motion-reduce:transition-none",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F07832]",
                      active
                        ? "bg-[#F07832]/10 text-slate-900 dark:text-white"
                        : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900",
                    )}
                  >
                    <Icon
                      aria-hidden
                      className={cn(
                        "size-5",
                        active ? "text-[#F07832]" : "text-neutral-400",
                      )}
                    />
                    {option.name}
                  </Link>
                );
              })}

              <div className="mt-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-[#F07832] text-white hover:bg-[#F07832]/90"
                >
                  <Link href="/dashboard">Talk to the Assistant</Link>
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
};

export default AppHeader;