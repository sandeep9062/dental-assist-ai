"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Banknote,
  Bot,
  Building2,
  CreditCard,
  Home,
  LayoutDashboard,
  ShieldAlert,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Clinics", href: "/admin/clinics", icon: Building2 },
  { name: "AI agents", href: "/admin/ai-agents", icon: Bot },
  { name: "AI safety", href: "/admin/safety", icon: ShieldAlert },
  { name: "Revenue", href: "/admin/revenue", icon: CreditCard },
  { name: "Plans", href: "/admin/plans", icon: Banknote },
  { name: "Home", href: "/", icon: Home },
];

const AdminSidebar = () => {
  const pathname = usePathname();
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <nav
      aria-label="Admin"
      className="flex gap-1 overflow-x-auto border-b border-neutral-200 px-4 py-2 md:sticky md:top-20 md:w-56 md:shrink-0 md:flex-col md:self-start md:overflow-visible md:border-b-0 md:p-0 dark:border-neutral-800"
    >
      <p className="hidden px-3 pb-2 text-xs font-medium uppercase tracking-wide text-neutral-500 md:block">
        Admin
      </p>
      {LINKS.map(({ name, href, icon: Icon }) => {
        const active = isActive(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              active
                ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                : "text-neutral-600 hover:bg-neutral-100 hover:text-slate-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-slate-100",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {name}
          </Link>
        );
      })}
    </nav>
  );
};

export default AdminSidebar;
