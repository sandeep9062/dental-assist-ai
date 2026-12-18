"use client";

import { useContext } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { CalendarCheck, Clock, Info, Mic } from "lucide-react";
import { UserDetailContext } from "@/context/UserDetailContext";
import { Button } from "@/components/ui/button";
import { MedAssistBentoGrid } from "@/extraCompontent/BentoGridThirdDemo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/public/hero.png";

const HEADLINE = "Your AI Dental Assistant, Ready Anytime";

const HIGHLIGHTS = [
  { icon: Mic, label: "Talk by voice" },
  { icon: CalendarCheck, label: "Book in minutes" },
  { icon: Clock, label: "Available 24/7" },
];

// A real sequence, so numbering is meaningful here
const STEPS = [
  {
    title: "Describe your problem",
    text: "Tell the assistant what is bothering you, just by talking.",
  },
  {
    title: "Get guided to the right care",
    text: "Receive general guidance on what kind of visit makes sense.",
  },
  {
    title: "Book an appointment",
    text: "Choose a time and confirm it in minutes, any hour of the day.",
  },
];

export default function Home() {
  const { userDetail } = useContext(UserDetailContext);
  const reduceMotion = useReducedMotion();
  const ctaHref = userDetail ? "/dashboard" : "/sign-in";

  // Skip the staged entrance for people who prefer reduced motion
  const fade = (delay: number, y = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay, ease: "easeOut" as const },
        };

  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-x-clip pt-10">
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

      <main className="flex w-full flex-col items-center">
        {/* Hero */}
        <section className="relative w-full px-4 pb-8 pt-10 md:pb-16 md:pt-20">
          {/* Faint grid that fades out toward the edges */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_0%,black,transparent)] [background-image:linear-gradient(to_right,rgb(0_0_0/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.04)_1px,transparent_1px)] [background-size:48px_48px] dark:[background-image:linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)]"
          />
          {/* Soft glow behind the headline, using the existing blue */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-[min(90vw,48rem)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
          />

          <h1 className="relative z-10 mx-auto max-w-4xl text-balance text-center text-3xl font-bold leading-tight tracking-tight text-slate-700 md:text-5xl lg:text-7xl dark:text-slate-300">
            {HEADLINE.split(" ").map((word, index) => (
              <motion.span
                key={index}
                {...(reduceMotion
                  ? {}
                  : {
                      initial: { opacity: 0, filter: "blur(4px)", y: 10 },
                      animate: { opacity: 1, filter: "blur(0px)", y: 0 },
                      transition: {
                        duration: 0.3,
                        delay: index * 0.07,
                        ease: "easeInOut",
                      },
                    })}
                className="mr-2 inline-block last:mr-0 md:mr-3"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            {...fade(0.5)}
            className="relative z-10 mx-auto mt-6 max-w-xl text-pretty text-center text-base font-normal leading-relaxed text-neutral-600 md:text-lg dark:text-neutral-400"
          >
            Talk to our AI dental assistant by voice. Describe your problem, get
            guided to the right care, and book an appointment in minutes,
            available 24/7.
          </motion.p>

          <motion.div
            {...fade(0.6)}
            className="relative z-10 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <Button
              asChild
              size="lg"
              className="w-full max-w-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 sm:w-60"
            >
              <Link href={ctaHref}>Talk to the AI Assistant</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full max-w-xs transition-all duration-300 hover:-translate-y-0.5 sm:w-48"
            >
              <a href="#how-it-works">See how it works</a>
            </Button>
          </motion.div>

          {/* Quick highlights as small pills */}
          <motion.ul
            {...fade(0.7)}
            className="relative z-10 mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-2 text-sm text-neutral-600 dark:text-neutral-400"
          >
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white/60 px-3 py-1.5 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60"
              >
                <Icon className="size-4 text-blue-500" aria-hidden />
                <span>{label}</span>
              </li>
            ))}
          </motion.ul>

          {/* Disclaimer */}
          <p className="relative z-10 mx-auto mt-6 flex max-w-md items-start justify-center gap-2 text-center text-xs leading-relaxed text-neutral-500">
            <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            <span>
              The assistant helps with scheduling and general guidance. It does
              not give medical diagnoses. In an emergency, call your local
              emergency number.
            </span>
          </p>

          {/* Product preview in a framed card */}
          <motion.div
            {...fade(0.8, 16)}
            className="relative z-10 mx-auto mt-14 w-full max-w-5xl md:mt-20"
          >
            <div
              aria-hidden
              className="absolute inset-x-8 -bottom-6 -top-2 -z-10 rounded-3xl bg-blue-500/10 blur-2xl"
            />
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 p-2 shadow-xl shadow-neutral-900/5 backdrop-blur-sm md:p-3 dark:border-neutral-800 dark:bg-neutral-900/60 dark:shadow-black/30">
              {/* Product preview image (imported from /public for Next.js image optimization) */}
              <Image
                src={heroImage}
                alt="Preview of the AI dental assistant"
                width={1600}
                height={900}
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="aspect-[16/9] h-auto w-full rounded-xl object-contain"
              />
            </div>
          </motion.div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          aria-labelledby="how-it-works-title"
          className="w-full scroll-mt-24 px-4 py-16 md:py-24"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="how-it-works-title"
              className="text-2xl font-bold tracking-tight text-slate-700 md:text-3xl dark:text-slate-300"
            >
              From first question to booked visit
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              Three steps, all in one conversation.
            </p>
          </div>

          <ol className="relative mx-auto mt-12 grid max-w-4xl gap-10 md:grid-cols-3 md:gap-8">
            {/* Connecting line behind the step markers (desktop only) */}
            <div
              aria-hidden
              className="absolute left-[16.66%] right-[16.66%] top-5 hidden h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent md:block dark:via-neutral-700"
            />
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="relative flex gap-4 md:flex-col md:items-center md:gap-5 md:text-center"
              >
                <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-blue-500/40 bg-white text-sm font-semibold text-blue-500 dark:bg-neutral-950">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-slate-700 dark:text-slate-300">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Features */}
        <section
          id="features"
          aria-labelledby="features-title"
          className="w-full scroll-mt-24 px-4 pb-16 pt-6 md:pb-24"
        >
          <div className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
            <h2
              id="features-title"
              className="text-2xl font-bold tracking-tight text-slate-700 md:text-3xl dark:text-slate-300"
            >
              Explore the AI Dental Assistant
            </h2>
            <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
          </div>
          <div className="mx-auto w-full max-w-6xl">
            <MedAssistBentoGrid />
          </div>
        </section>

        {/* Closing call to action */}
        <section className="w-full px-4 pb-8">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-neutral-200 px-6 py-12 text-center md:py-16 dark:border-neutral-800">
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 h-40 w-[min(80vw,32rem)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
            />
            <h2 className="relative text-balance text-2xl font-bold tracking-tight text-slate-700 md:text-3xl dark:text-slate-300">
              Have a dental question? Just ask.
            </h2>
            <p className="relative mx-auto mt-3 max-w-md text-pretty text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              Start a voice conversation now and book your visit when you are
              ready.
            </p>
            <Button
              asChild
              size="lg"
              className="relative mt-8 w-full max-w-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 sm:w-60"
            >
              <Link href={ctaHref}>Talk to the AI Assistant</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
