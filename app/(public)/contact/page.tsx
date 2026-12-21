"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  Clock,
  Headset,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircle,
  Mic,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

/* ------------------------------------------------------------------ */
/* Edit your real details here. Everything on the page reads from this. */
/* ------------------------------------------------------------------ */
const CONTACT = {
  email: "sandeepsaini157219@gmail.com",
  phone: "9729907448",
  whatsapp: "9729907448",
  whatsappMessage: "Hi PearlDesk.",
  hours: "Mon – Fri, 9 AM – 6 PM",
  address: "Sector 12, Panchkula, Haryana, India",
};

const FAQS = [
  {
    q: "Does PearlDesk give medical or dental diagnoses?",
    a: "No. PearlDesk helps with scheduling and general guidance only. For a diagnosis or treatment advice, please see a licensed dentist.",
  },
  {
    q: "How do I book an appointment?",
    a: "Sign in, talk to the AI assistant by voice, describe your problem, and it will guide you to the right care and help you pick a time.",
  },
  {
    q: "What should I do in a dental emergency?",
    a: "Call your local emergency number or visit the nearest emergency department. Don't wait for a reply from our support team.",
  },
  {
    q: "How quickly will support reply?",
    a: "We aim to reply within one business day. Messages sent outside working hours are answered when the team is back online.",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-800">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-slate-100 to-slate-50">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-slate-100/70 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-500 shadow-sm backdrop-blur">
              <HeartPulse size={17} />
              PearlDesk Support Center
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              We&apos;re here to
              <span className="bg-gradient-to-r from-blue-500 to-slate-400 bg-clip-text text-transparent">
                {" "}
                care{" "}
              </span>
              and help you.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Questions about your appointments, your account, or the PearlDesk
              AI dental assistant? Our team is just a message away.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:-translate-y-0.5 hover:bg-blue-600"
              >
                <MessageCircle size={19} />
                Contact Support
              </a>

              <Link
                href="/help"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-500"
              >
                Help Center
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-green-600" />
                Secure support
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-blue-500" />
                Replies within one business day
              </div>
            </div>
          </div>

          {/* Hero illustration */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-8 rounded-full bg-blue-500/50 blur-3xl" />

            <div className="relative rounded-[2.5rem] border border-white bg-white/70 p-5 shadow-2xl shadow-slate-200/70 backdrop-blur">
              <div className="relative overflow-hidden rounded-[2rem] bg-[#EEF6F7]">
                <Image
                  src="/email-sent.png"
                  alt="PearlDesk customer support"
                  width={800}
                  height={800}
                  priority
                  className="h-auto w-full object-contain"
                />
              </div>

              <div className="absolute top-16 -left-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm-flex">
                <div className="rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm">
                  <Headset size={23} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    We&apos;re listening
                  </p>
                  <p className="text-xs text-slate-500">Here to help you</p>
                </div>
              </div>

              <div className="absolute right-5 -bottom-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
                <div className="rounded-xl bg-green-100 p-3 text-green-600">
                  <HeartPulse size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Your care matters
                  </p>
                  <p className="text-xs text-slate-500">
                    Patient-first support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick highlights */}
      <section className="px-6">
        <div className="mx-auto -mt-2 grid max-w-5xl gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-3">
          <Highlight
            icon={<Mic size={20} />}
            title="Voice-first assistant"
            text="Describe your problem by speaking."
          />
          <Highlight
            icon={<CalendarCheck size={20} />}
            title="Book in minutes"
            text="Get guided to care and pick a time."
          />
          <Highlight
            icon={<Clock size={20} />}
            title="Available 24/7"
            text="The assistant is ready any time."
          />
        </div>
      </section>

      {/* Contact information */}
      <section className="px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-4 py-2 text-xs font-bold tracking-widest text-blue-500 uppercase">
              <Sparkles size={15} />
              Get in touch
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              How can we help you today?
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              Our team is ready to answer your questions and make your PearlDesk
              experience better.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <ContactCard
              icon={<Mail size={24} />}
              title="Email Support"
              description="Send us your questions anytime."
              value={CONTACT.email}
              href={`mailto:${CONTACT.email}?subject=PearlDesk%20Contact%20Request`}
            />

            <ContactCard
              icon={<Phone size={24} />}
              title="Phone Support"
              description="Speak directly with our team."
              value={CONTACT.phone || "Add your phone number"}
              href={
                CONTACT.phone
                  ? `tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`
                  : undefined
              }
            />

            <ContactCard
              icon={<Clock size={24} />}
              title="Working Hours"
              description="Our regular support availability."
              value={CONTACT.hours}
            />

            <ContactCard
              icon={<MapPin size={24} />}
              title="Our Location"
              description="Find our office and team."
              value={CONTACT.address || "Add your office address"}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-slate-500">
              Quick answers before you reach out.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition open:border-blue-500/40 open:shadow-lg"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-800 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-blue-500"
                  />
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="px-6 pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 to-slate-900 px-7 py-12 text-white shadow-xl shadow-slate-200 sm:px-12 lg:px-16">
          <div className="absolute -top-32 -right-20 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-sky-300/10 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-blue-500">
                <Activity size={19} />
                <span className="text-sm font-bold tracking-widest uppercase">
                  We&apos;re always here for you
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Need a little more help?
              </h2>

              <p className="mt-4 leading-7 text-slate-300">
                Explore our Help Center for answers about your account, AI
                consultations, and PearlDesk services.
              </p>
            </div>

            <Link
              href="/help"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-blue-500 transition hover:-translate-y-1 hover:bg-blue-100"
            >
              Visit Help Center
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* Privacy note */}
      <section className="px-6 pb-16">
        <div className="mx-auto flex max-w-7xl items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-700 dark:text-slate-200">
              Your privacy and safety come first
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Please do not share passwords, payment details, or sensitive
              medical information through general support channels. For medical
              or dental emergencies, contact your local emergency services
              immediately rather than waiting for a response from PearlDesk.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Highlight({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500 text-blue-500">
        {icon}
      </div>
      <div>
        <p className="text-sm font-bold text-slate-800">{title}</p>
        <p className="text-xs text-slate-500">{text}</p>
      </div>
    </div>
  );
}

function ContactCard({
  icon,
  title,
  description,
  value,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10 dark:border-neutral-800 dark:bg-neutral-900/60">
      <div className="flex size-10 items-center justify-center rounded-full bg-blue-500/10 text-blue-500 transition">
        {icon}
      </div>

      <h3 className="mt-4 text-lg font-semibold text-slate-700 dark:text-slate-200">
        {title}
      </h3>

      <p className="mt-2 min-h-10 text-sm leading-6 text-slate-500">
        {description}
      </p>

      {href ? (
        <a
          href={href}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold break-all text-blue-500 hover:underline"
        >
          {value}
          <ArrowRight size={15} />
        </a>
      ) : (
        <p className="mt-4 text-sm font-semibold text-slate-700">{value}</p>
      )}
    </div>
  );
}
