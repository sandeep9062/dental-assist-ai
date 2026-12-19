import React from "react";
import Link from "next/link";
import {
  Bot,
  Database,
  Info,
  KeyRound,
  Lock,
  Mic,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Security and privacy",
  description:
    "How the AI dental assistant handles your voice, health information and account data.",
};

/*
 * IMPORTANT: every statement on this page is a claim to your users.
 * Review each one with whoever built your backend and make sure it is TRUE
 * for your product today. Edit or remove anything that is not.
 * Do not mention certifications (HIPAA, ISO 27001, SOC 2) unless you hold them.
 */
const PRACTICES = [
  {
    icon: Lock,
    title: "Encrypted connections",
    text: "All traffic between your device and the service travels over HTTPS.",
  },
  {
    icon: KeyRound,
    title: "Secure sign-in",
    text: "Access to your consultations requires you to be signed in to your own account.",
  },
  {
    icon: Database,
    title: "Only what is needed",
    text: "We store your account details, session notes and generated reports so you can see your history.",
  },
  {
    icon: Mic,
    title: "Voice processing",
    text: "Your voice is sent to speech and AI providers to transcribe and answer in real time during a call.",
  },
  {
    icon: UserCheck,
    title: "You are in control",
    text: "You can ask us to export or delete your data at any time.",
  },
  {
    icon: Bot,
    title: "Clear AI limits",
    text: "The assistant gives general guidance and helps you book. It does not diagnose or prescribe.",
  },
];

const PERMISSIONS = [
  {
    heading: "What we collect",
    items: [
      "Account details such as your name and email",
      "What you tell the assistant, as text transcripts",
      "Reports generated from your consultations",
    ],
  },
  {
    heading: "What we do not do",
    items: [
      "Sell your personal or health information",
      "Use your conversations for advertising",
      "Let the assistant replace a dentist or give a diagnosis",
    ],
  },
];

const SecurityPage = () => {
  return (
    <>
      <Navbar />
      <div className="relative mx-auto w-full max-w-5xl px-4 py-10 md:px-6 md:py-16">
        {/* Soft glow behind the heading */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-56 w-[min(90vw,48rem)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
        />

        {/* Header */}
        <header className="mx-auto max-w-2xl text-center">
          <span className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
            <ShieldCheck className="size-6" aria-hidden />
          </span>
          <h1 className="text-balance text-3xl font-bold tracking-tight text-slate-700 md:text-5xl dark:text-slate-300">
            Your health information, handled with care
          </h1>
          <p className="mt-4 text-pretty text-base leading-relaxed text-neutral-600 md:text-lg dark:text-neutral-400">
            Talking about your teeth and health is personal. Here is plainly how
            we protect it.
          </p>
          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
        </header>

        {/* Practices */}
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {PRACTICES.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <article className="h-full rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10 dark:border-neutral-800 dark:bg-neutral-900/60">
                <span className="flex size-10 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h2 className="mt-4 text-base font-semibold text-slate-700 dark:text-slate-200">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {text}
                </p>
              </article>
            </li>
          ))}
        </ul>

        {/* Collect / do not do */}
        <section
          aria-label="Data practices"
          className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2"
        >
          {PERMISSIONS.map((block) => (
            <div
              key={block.heading}
              className="rounded-2xl border border-neutral-200 bg-white/60 p-6 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60"
            >
              <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
                {block.heading}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-blue-500"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Emergency / limits */}
        <p className="mx-auto mt-8 flex max-w-lg items-start justify-center gap-2 text-center text-xs leading-relaxed text-neutral-500">
          <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          <span>
            The assistant helps with scheduling and general guidance. It does
            not give medical diagnoses. In an emergency, call your local
            emergency number.
          </span>
        </p>

        {/* Contact / responsible disclosure */}
        <section className="relative mx-auto mt-14 max-w-3xl overflow-hidden rounded-2xl border border-neutral-200 px-6 py-10 text-center md:mt-20 md:py-14 dark:border-neutral-800">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-32 w-[min(80vw,28rem)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
          />
          <h2 className="relative text-balance text-xl font-bold tracking-tight text-slate-700 md:text-2xl dark:text-slate-300">
            Questions, or found a security issue?
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-pretty text-sm leading-relaxed text-neutral-600 md:text-base dark:text-neutral-400">
            Ask us about your data, request an export or deletion, or report a
            vulnerability. We will reply as soon as we can.
          </p>
          <Button asChild size="lg" className="relative mt-6">
            <Link href="mailto:sandeepsaini157219@gmail.com">Contact us</Link>
          </Button>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default SecurityPage;
