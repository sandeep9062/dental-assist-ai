"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ShieldCheck } from "lucide-react";

const FEATURES = [
  {
    icon: "/audio.png",
    title: "Talk, don't type",
    text: "Describe your dental problem by voice and get guided to the right care.",
  },
  {
    icon: "/brain.png",
    title: "Book in minutes",
    text: "Pick a time that works for you without phone calls or waiting.",
  },
  {
    icon: "/calendar.png",
    title: "Available 24/7",
    text: "Your assistant is ready any time of day, including weekends.",
  },
];

interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  /** Content under the form, e.g. "Already have an account?" */
  footer?: React.ReactNode;
}

/**
 * Shared split-screen layout for the sign-in and sign-up pages.
 * Left: brand panel (desktop only). Right: the form.
 * Save as components/auth/AuthShell.tsx
 */
export function AuthShell({
  title,
  description,
  children,
  footer,
}: AuthShellProps) {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-black p-12 text-white lg:flex lg:flex-col lg:justify-between">
        {/* Decorative shapes */}
        <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-emerald-300/20 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07832] focus-visible:ring-offset-2"
        >
          <div className="size-8 rounded-full bg-gradient-to-br from-white via-[#F07832]/60 to-[#F07832] shadow-sm ring-1 ring-[#F07832]/30" />
          <span className="text-lg font-bold tracking-tight text-white md:text-xl dark:text-slate-200">
            Pearl<span className="text-[#F07832]">Desk</span>
          </span>
        </Link>

        <div className="relative my-auto max-w-md py-12">
          <h2 className="text-4xl leading-tight font-bold tracking-tight">
            Your AI dental assistant, ready anytime.
          </h2>

          <ul className="mt-12 space-y-8">
            {FEATURES.map(({ icon: Icon, title: t, text }) => (
              <li key={t} className="flex items-center gap-4">
                <span className="flex items-center justify-center">
                  <Image
                    src={Icon}
                    alt=""
                    width={58}
                    height={58}
                    className="size-24"
                  />
                </span>

                <div className="flex-1">
                  <p className="font-semibold">{t}</p>
                  <p className="text-sm leading-relaxed text-white/80">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative flex items-start gap-2 text-xs text-white/75">
          <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          PearlDesk helps with scheduling and general guidance and does not give
          medical diagnoses. In an emergency, call your local emergency number.
        </p>
      </aside>

      {/* Form panel */}
      <section className="relative flex items-center justify-center bg-background px-4 py-12 md:px-8">
        <Link
          href="/"
          className="absolute top-6 left-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground md:left-8"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="w-full max-w-sm"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07832] focus-visible:ring-offset-2"
          >
            <div className="size-8 rounded-full bg-gradient-to-br from-white via-[#F07832]/60 to-[#F07832] shadow-sm ring-1 ring-[#F07832]/30" />
            <span className="text-lg font-bold tracking-tight text-black md:text-xl dark:text-slate-200">
              Pearl<span className="text-[#F07832]">Desk</span>
            </span>
          </Link>

          <div className="mb-8 mt-8 space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>

          {children}

          {footer && (
            <div className="mt-8 text-center text-sm text-muted-foreground">
              {footer}
            </div>
          )}
        </motion.div>
      </section>
    </main>
  );
}
