"use client";

import { useContext } from "react";
import { toast } from "sonner";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

// User detail context from provider
import { UserDetailContext } from "@/context/UserDetailContext";

import { Button } from "@/components/ui/button";
// NOTE: "extraCompontent" is spelled as in your original import. If you rename
// the folder to "extraComponent", update this path too.
import { MedAssistBentoGrid } from "@/extraCompontent/BentoGridThirdDemo";
import ProfileMenu from "@/components/ProfileMenu";

type AppUser = {
  name: string;
  phone?: string;
  email?: string;
  imageUrl?: string | null;
};

const HEADLINE = "Your AI Dental Assistant, Ready Anytime";

export default function Home() {
  const { userDetail } = useContext(UserDetailContext);

  return (
    <div className="relative my-10 flex flex-col items-center justify-center">
      <Navbar />

      {/* Decorative border lines */}
      <div className="pointer-events-none absolute inset-y-0 left-0 h-full w-px bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 h-full w-px bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px w-full bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute inset-x-0 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
      </div>

      <section className="px-4 py-10 md:py-20">
        <h1 className="relative z-10 mx-auto max-w-4xl text-center text-2xl font-bold text-slate-700 md:text-4xl lg:text-7xl dark:text-slate-300">
          {HEADLINE.split(" ").map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{
                duration: 0.3,
                delay: index * 0.1,
                ease: "easeInOut",
              }}
              className="mr-2 inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.8 }}
          className="relative z-10 mx-auto max-w-xl py-4 text-center text-lg font-normal text-neutral-600 dark:text-neutral-400"
        >
          Talk to our AI dental assistant by voice. Describe your problem, get
          guided to the right care, and book an appointment in minutes,
          available 24/7.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1 }}
          className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            asChild
            size="lg"
            className="w-60 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Link href={userDetail ? "/dashboard" : "/sign-in"}>
              Talk to the AI Assistant
            </Link>
          </Button>
        </motion.div>

        <p className="relative z-10 mx-auto mt-4 max-w-md text-center text-xs text-neutral-500">
          The assistant helps with scheduling and general guidance. It does not
          give medical diagnoses. In an emergency, call your local emergency
          number.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 1.2 }}
          className="relative z-10 mt-20 rounded-3xl border border-neutral-200 bg-neutral-100 p-4 shadow-md dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="w-full overflow-hidden rounded-xl border border-gray-300 dark:border-gray-700">
            {/* Replace the file in /public with a dental preview image */}
            <Image
              src="/Hero.png"
              alt="Preview of the AI dental assistant"
              width={1600}
              height={900}
              priority
              className="aspect-[16/9] h-auto w-full object-contain"
            />
          </div>
        </motion.div>
      </section>

      {/* Shown to signed-in users only in production. Gate it with your auth
          state, otherwise visitors see patient data. */}
      <section className="w-full px-4">
        <h2 className="mb-4 text-center text-2xl font-bold text-slate-700 dark:text-slate-300">
          Explore the AI Dental Assistant
        </h2>
        <MedAssistBentoGrid />
      </section>

      <Footer />
    </div>
  );
}

const Navbar = () => {
  const { userDetail, loading, refreshUser, signOut } =
    useContext(UserDetailContext);

  return (
    <nav className="sticky top-0 z-50 flex w-full items-center justify-between border-t border-b border-neutral-200 bg-white/80 px-4 py-3 backdrop-blur-md md:px-8 dark:border-neutral-800 dark:bg-neutral-950/80">
      <Link href="/" className="flex items-center gap-2.5">
        <div className="size-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 shadow-sm" />
        {/* span, not h1: the page already has one h1 */}
        <span className="text-lg font-bold tracking-tight text-slate-700 md:text-2xl dark:text-slate-200">
          DentAI
        </span>
      </Link>

      <div className="flex h-9 items-center">
        {loading ? (
          // Placeholder while auth state loads, avoids a login-button flash
          <div className="size-9 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800" />
        ) : userDetail ? (
          <ProfileMenu
            name={userDetail.name}
            email={userDetail.email}
            imageUrl={userDetail.imageUrl}
            onSignOut={signOut}
          />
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

const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { label: "Home", href: "/" },
      { label: "Talk to the Assistant", href: "/sign-in" },
      { label: "Sign in", href: "/sign-in" },
    ],
  },
  {
    // Create these pages before launch, or remove the links.
    title: "Legal",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

const Footer = () => {
  const { userDetail, signOut } = useContext(UserDetailContext);

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success("Signed out successfully");
    } catch (error) {
      toast.error("Failed to sign out. Please try again.");
    }
  };

  return (
    <footer className="mt-20 w-full border-t border-neutral-200 px-4 py-10 dark:border-neutral-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:justify-between">
        {/* Brand */}
        <div className="max-w-xs">
          <Link href="/" className="flex items-center gap-2">
            <div className="size-7 rounded-full bg-gradient-to-br from-green-400 to-blue-500" />
            <span className="text-xl font-bold text-slate-700 dark:text-slate-300">
              DentAI
            </span>
          </Link>
          <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
            Your AI dental assistant for guidance and appointment booking,
            available 24/7.
          </p>
        </div>

        {/* Link columns */}
        <div className="flex gap-16">
          {FOOTER_LINKS.map((group) => {
            // Filter out "Sign in" link when user is logged in
            const filteredLinks =
              group.title !== "Product"
                ? group.links
                : group.links.filter(
                    (link) => link.label !== "Sign in" || !userDetail,
                  );

            return (
              <div key={group.title}>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {filteredLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-neutral-600 transition-colors hover:text-blue-500 dark:text-neutral-400 dark:hover:text-blue-400"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                {/* Show Dashboard link when user is logged in */}

                {userDetail && (
                  <ul className="mt-3 space-y-2">
                    <li key="dashboard">
                      <Link
                        href="/dashboard"
                        className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
                      >
                        Dashboard
                      </Link>
                    </li>
                  </ul>
                )}
              </div>
            );
          })}

          {/* Show Sign out link when user is logged in */}
          {userDetail && (
            <div>
              <li>
                <Link
                  href="/api/auth/signout"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSignOut();
                  }}
                  className="text-sm text-neutral-600 transition-colors hover:text-red-500 dark:text-neutral-400 dark:hover:text-red-400"
                >
                  Sign out
                </Link>
              </li>
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-neutral-200 pt-6 text-xs text-neutral-500 md:flex-row md:items-center md:justify-between dark:border-neutral-800">
        <p>© {new Date().getFullYear()} DentAI. All rights reserved.</p>
        <p className="max-w-md md:text-right">
          DentAI does not provide medical diagnoses. In an emergency, call your
          local emergency number.
        </p>
      </div>
    </footer>
  );
};
