"use client";

import { useContext } from "react";
import { toast } from "sonner";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { UserDetailContext } from "@/context/UserDetailContext";
import { Button } from "@/components/ui/button";
import { MedAssistBentoGrid } from "@/extraCompontent/BentoGridThirdDemo";
import ProfileMenu from "@/components/ProfileMenu";

const Navbar = () => {
  const { userDetail, loading, refreshUser, signOut } =
    useContext(UserDetailContext);

  return (
    <nav className="sticky top-0 z-50 flex w-full items-center justify-between border-t border-b border-neutral-200 bg-white/80 px-4 py-3 backdrop-blur-md md:px-8 dark:border-neutral-800 dark:bg-neutral-950/80">
      {/* Logo */}
      <Link
        href="/"
        className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07832] focus-visible:ring-offset-2"
      >
        <div className="size-8 rounded-full bg-gradient-to-br from-white via-[#F07832]/10 to-[#F07832] shadow-sm ring-1 ring-[#F07832]/30" />
        {/* span, not h1: the page already has one h1 */}
        <span className="text-lg font-bold tracking-tight text-slate-700 md:text-xl dark:text-slate-200">
          Pearl<span className="text-[#F07832]">Desk</span>
        </span>
      </Link>

      <div className="flex h-9 items-center">
        {loading ? (
          // Placeholder while auth state loads, avoids a login-button flash
          <div className="size-9 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800" />
        ) : userDetail ? (
          <>
            <Button
              asChild
              className="rounded-full px-5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 mr-3"
            >
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <ProfileMenu
              name={userDetail.name}
              email={userDetail.email}
              imageUrl={userDetail.imageUrl}
              onSignOut={signOut}
            />
          </>
        ) : (
          <Button
            asChild
            className="rounded-full px-5 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Link href="/sign-in">Log in</Link>
          </Button>
        )}
      </div>
    </nav>
  );
};
export default Navbar;
