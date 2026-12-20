"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import { UserDetailContext } from "@/context/UserDetailContext";

type FooterLink = { label: string; href: string };

// Create these pages before launch, or remove the links.
const LEGAL_LINKS: FooterLink[] = [
  { label: "Contact", href: "/contact" },
  { label: "Security", href: "/security" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

const linkClass =
  "rounded-sm text-sm text-neutral-600 transition-colors hover:text-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:text-neutral-400 dark:hover:text-blue-400 dark:focus-visible:ring-offset-neutral-950";

const Footer = () => {
  const { userDetail, signOut } = useContext(UserDetailContext);
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOut();
    } catch (error) {
      console.error("Sign out failed:", error);
    } finally {
      setSigningOut(false);
    }
  };

  const productLinks: FooterLink[] = [
    { label: "Home", href: "/" },
    { label: "For Clinics", href: "/for-clinics" },

    { label: "Pricing", href: "/pricing" },
    {
      label: "Talk to the Assistant",
      // Signed-in users go straight to the dashboard instead of the sign-in page
      href: userDetail ? "/dashboard" : "/sign-in",
    },
  ];

  return (
    <footer className="relative mt-20 w-full border-t border-neutral-200 px-4 py-12 dark:border-neutral-800">
      {/* Matches the accent line used on the home page */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
      />

      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:justify-between">
        {/* Brand */}
        <div className="max-w-xs">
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
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            Your AI dental assistant for guidance and appointment booking,
            available 24/7.
          </p>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 sm:gap-x-16">
          <nav aria-label="Product">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              Product
            </h3>
            <ul className="mt-3 space-y-2">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              Account
            </h3>
            <ul className="mt-3 space-y-2">
              {userDetail ? (
                <>
                  <li>
                    <Link
                      href="/dashboard"
                      className="rounded-sm text-sm font-medium text-blue-600 transition-colors hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:text-blue-400 dark:hover:text-blue-200 dark:focus-visible:ring-offset-neutral-950"
                    >
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={signingOut}
                      className="rounded-sm text-sm text-neutral-600 transition-colors hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:text-neutral-400 dark:hover:text-red-400 dark:focus-visible:ring-offset-neutral-950"
                    >
                      {signingOut ? "Signing out…" : "Sign out"}
                    </button>
                  </li>
                </>
              ) : (
                <li>
                  <Link href="/sign-in" className={linkClass}>
                    Sign in
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          <nav aria-label="Legal" className="col-span-2 sm:col-span-1">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              Legal
            </h3>
            <ul className="mt-3 space-y-2">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-neutral-200 pt-6 text-xs leading-relaxed text-neutral-500 md:flex-row md:items-center md:justify-between dark:border-neutral-800">
        <p>© {new Date().getFullYear()} PearlDesk. All rights reserved.</p>
        <p className="max-w-md md:text-right">
          PearlDesk does not provide medical diagnoses. In an emergency, call
          your local emergency number.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
