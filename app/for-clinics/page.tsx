import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  Info,
  Mic,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Siren,
  Stethoscope,
  UserPlus,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ClinicEnrollForm from "./_components/ClinicEnrollForm";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "For clinics",
  description:
    "Let an AI dental assistant talk to your patients 24/7, summarise their concerns and send you booking requests. Apply for a pilot.",
};

/*
 * EDIT THIS PAGE'S PROMISES TO MATCH YOUR PRODUCT.
 * - No numbers (like "reduce no-shows by 30%") are used on purpose.
 *   Add them only when you have real pilot results.
 * - Items marked soon: true are not built yet. Keep them honest.
 */

const HIGHLIGHTS = [
  { icon: Clock, label: "Answers 24/7" },
  { icon: Mic, label: "Talks by voice" },
  { icon: ClipboardList, label: "Summary before every visit" },
];

const BENEFITS = [
  {
    icon: Clock,
    title: "Catch patients after hours",
    text: "Patients often look for a dentist in the evening or on weekends, when your phone is not answered. The assistant talks to them any time and turns the conversation into a booking request.",
  },
  {
    icon: FileText,
    title: "Know the problem before the visit",
    text: "Every conversation becomes a short summary: what hurts, for how long and how badly. Your dentist walks in prepared, and the appointment starts faster.",
  },
  {
    icon: Siren,
    title: "Urgent cases stand out",
    text: "Conversations are tagged routine, soon or emergency, so your team sees swelling, injury or severe pain first.",
  },
  {
    icon: PhoneCall,
    title: "Less time on the phone",
    text: "Routine questions and first-contact details are handled for you, so your front desk can focus on the patients in the clinic.",
  },
  {
    icon: Users,
    title: "A better first impression",
    text: "Patients get an immediate, friendly answer instead of voicemail. That is often what decides which clinic they choose.",
  },
  {
    icon: ShieldCheck,
    title: "Built with safety in mind",
    text: "The assistant gives general guidance only. It does not diagnose or prescribe, and it points patients to emergency care when needed.",
  },
];

const HOW_IT_WORKS = [
  {
    title: "A patient talks to the assistant",
    text: "They describe their problem by voice, in their own words, whenever it suits them.",
  },
  {
    title: "The assistant guides and summarises",
    text: "It asks the right follow-up questions, suggests what kind of visit makes sense, and writes a clear summary with an urgency tag.",
  },
  {
    title: "The request reaches your dashboard",
    text: "You see the patient, their concern and the urgency, ready for your team to review.",
  },
  {
    title: "You confirm and treat",
    text: "Your staff confirms the appointment, and your dentist reads the summary before the patient arrives.",
  },
];

const WHAT_YOU_GET = [
  { text: "AI voice assistant for your patients", soon: false },
  { text: "Clinic dashboard for appointments and conversations", soon: false },
  { text: "AI conversation summaries with urgency tags", soon: false },
  { text: "Dentist profiles and working hours", soon: false },
  { text: "Safety rules: no diagnosis, emergency guidance", soon: false },
  { text: "Hands-on help setting up your pilot", soon: false },
  { text: "Calendar sync and automatic booking", soon: true },
  { text: "Appointment reminders by SMS or WhatsApp", soon: true },
  { text: "Your clinic name and branding", soon: true },
];

const REGISTER_STEPS = [
  {
    icon: UserPlus,
    title: "Apply",
    text: "Fill in the short form below. It takes about two minutes.",
  },
  {
    icon: PhoneCall,
    title: "We call you",
    text: "A short call to understand your clinic, your patients and what you want to improve.",
  },
  {
    icon: Stethoscope,
    title: "We set it up",
    text: "We add your clinic, dentists and working hours, and agree how the assistant should work for you.",
  },
  {
    icon: Rocket,
    title: "Start your pilot",
    text: "Go live with real patients, review the results together, and decide whether to continue.",
  },
];

const FAQS = [
  {
    q: "Does the assistant diagnose patients?",
    a: "No. It gives general guidance and helps patients book. Diagnosis and treatment always stay with your dentists. For serious symptoms it tells patients to seek emergency care.",
  },
  {
    q: "Do we need to install anything?",
    a: "No. Patients use it in the browser, and your team uses the web dashboard.",
  },
  {
    q: "What does the pilot cost?",
    a: "Tell us about your clinic in the form and we will explain the pilot terms on our call. See our pricing page for the general plans.",
  },
  {
    q: "How is patient information protected?",
    a: "Access is limited to the patient and your clinic, and we explain how data is handled on our security page. Please do not put patient details in the application form.",
  },
  {
    q: "Can we stop whenever we want?",
    a: "Yes. A pilot is meant to let you see if it works for your clinic, with no long commitment.",
  },
];

const card =
  "rounded-2xl border border-neutral-200 bg-white/60 shadow-sm backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60";

const SectionHeading = ({
  id,
  title,
  text,
}: {
  id: string;
  title: string;
  text?: string;
}) => (
  <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
    <h2
      id={id}
      className="text-balance text-2xl font-bold tracking-tight text-slate-700 md:text-4xl dark:text-slate-300"
    >
      {title}
    </h2>
    {text && (
      <p className="mt-3 text-pretty text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
        {text}
      </p>
    )}
    <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
  </div>
);

const ForClinicsPage = () => {
  return (
    <>
      <Navbar />
      <div className="relative overflow-x-clip">
        {/* ============ Hero ============ */}
        <section className="relative px-4 pb-16 pt-14 md:pb-24 md:pt-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_0%,black,transparent)] [background-image:linear-gradient(to_right,rgb(0_0_0/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.04)_1px,transparent_1px)] [background-size:48px_48px] dark:[background-image:linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-[min(90vw,48rem)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400">
              <Stethoscope className="size-3.5" aria-hidden />
              For dental clinics
            </p>

            <h1 className="mt-6 text-balance text-3xl font-bold leading-tight tracking-tight text-slate-700 md:text-5xl lg:text-6xl dark:text-slate-300">
              Never miss a patient again
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-neutral-600 md:text-lg dark:text-neutral-400">
              An AI dental assistant that talks to your patients by voice, any
              time of day. It listens to their problem, guides them to the right
              kind of visit and sends your team a clear booking request.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button
                asChild
                size="lg"
                className="w-full max-w-xs gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 sm:w-60"
              >
                <a href="#enroll">
                  Apply for a pilot
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full max-w-xs transition-all duration-300 hover:-translate-y-0.5 sm:w-48"
              >
                <a href="#how-it-works">See how it works</a>
              </Button>
            </div>

            <ul className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
              {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white/60 px-3 py-1.5 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60"
                >
                  <Icon className="size-4 text-blue-500" aria-hidden />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ Benefits ============ */}
        <section
          aria-labelledby="benefits-title"
          className="mx-auto w-full max-w-6xl px-4 py-12 md:py-20"
        >
          <SectionHeading
            id="benefits-title"
            title="Why clinics choose PearlDesk"
            text="Less missed demand, better prepared visits and a calmer front desk."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <article
                  className={`${card} h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10`}
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-slate-700 dark:text-slate-200">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {text}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </section>

        {/* ============ How it works ============ */}
        <section
          id="how-it-works"
          aria-labelledby="how-title"
          className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 md:py-20"
        >
          <SectionHeading
            id="how-title"
            title="How it works for your clinic"
            text="From a patient's first question to a prepared appointment."
          />
          <ol className="relative mx-auto grid max-w-5xl gap-10 md:grid-cols-4 md:gap-6">
            <div
              aria-hidden
              className="absolute left-[12.5%] right-[12.5%] top-5 hidden h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent md:block dark:via-neutral-700"
            />
            {HOW_IT_WORKS.map((step, i) => (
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

        {/* ============ What you get ============ */}
        <section
          aria-labelledby="get-title"
          className="mx-auto w-full max-w-4xl px-4 py-12 md:py-20"
        >
          <SectionHeading
            id="get-title"
            title="What you get"
            text="Everything you need to start, with more on the way."
          />
          <div className={`${card} relative overflow-hidden p-6 sm:p-8`}>
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            />
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {WHAT_YOU_GET.map((item) => (
                <li
                  key={item.text}
                  className="flex items-start gap-3 text-sm text-neutral-700 dark:text-neutral-300"
                >
                  <CheckCircle2
                    className={`mt-0.5 size-4 shrink-0 ${item.soon ? "text-neutral-400" : "text-blue-500"}`}
                    aria-hidden
                  />
                  <span>
                    {item.text}
                    {item.soon && (
                      <span className="ml-2 rounded-full border border-neutral-200 px-2 py-0.5 text-[11px] font-medium text-neutral-500 dark:border-neutral-700">
                        Coming soon
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-400">
              Curious about plans?{" "}
              <Link
                href="/pricing"
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                See pricing
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ============ How to register ============ */}
        <section
          aria-labelledby="register-title"
          className="mx-auto w-full max-w-6xl px-4 py-12 md:py-20"
        >
          <SectionHeading
            id="register-title"
            title="How to join us"
            text="Four simple steps. We do the heavy lifting."
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REGISTER_STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <article className={`${card} h-full p-6`}>
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="text-sm font-semibold text-neutral-400">
                      Step {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-700 dark:text-slate-200">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {text}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </section>

        {/* ============ Enrollment form ============ */}
        <section
          id="enroll"
          aria-labelledby="enroll-title"
          className="mx-auto w-full max-w-2xl scroll-mt-24 px-4 py-12 md:py-20"
        >
          <SectionHeading
            id="enroll-title"
            title="Apply for a pilot"
            text="Tell us about your clinic and we will get in touch."
          />
          <div
            className={`${card} relative overflow-hidden p-6 shadow-xl shadow-neutral-900/5 sm:p-8`}
          >
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 h-32 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
            />
            <div className="relative">
              <ClinicEnrollForm />
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section
          aria-labelledby="faq-title"
          className="mx-auto w-full max-w-2xl px-4 py-12 md:py-20"
        >
          <SectionHeading id="faq-title" title="Questions clinics ask" />
          <div className="space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-neutral-200 bg-white/60 px-5 py-4 backdrop-blur-sm transition-colors open:border-blue-500/30 dark:border-neutral-800 dark:bg-neutral-900/60"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-200 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden
                    className="text-lg leading-none text-blue-500 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ============ Closing CTA ============ */}
        <section className="px-4 pb-20">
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
              Ready to try it at your clinic?
            </h2>
            <p className="relative mx-auto mt-3 max-w-md text-pretty text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              Start with a pilot, see the results with your own patients, and
              decide from there.
            </p>
            <Button
              asChild
              size="lg"
              className="relative mt-8 w-full max-w-xs gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:w-60"
            >
              <a href="#enroll">
                <CalendarCheck className="size-4" aria-hidden />
                Apply for a pilot
              </a>
            </Button>

            <p className="relative mx-auto mt-6 flex max-w-md items-start justify-center gap-2 text-center text-xs leading-relaxed text-neutral-500">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              <span>
                The assistant helps with scheduling and general guidance. It
                does not give dental diagnoses.
              </span>
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default ForClinicsPage;
