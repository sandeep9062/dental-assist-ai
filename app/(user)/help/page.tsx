"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Search,
  MessageCircle,
  Headphones,
  Mic,
  CreditCard,
  ShieldCheck,
  UserRound,
  ChevronDown,
  Mail,
  Clock,
  HelpCircle,
  AlertCircle,
  Send,
  ExternalLink,
  Phone,
  MapPin,
  Wifi,
  Globe,
  RefreshCw,
  CheckCircle2,
  X,
  type LucideIcon,
} from "lucide-react";

import AppHeader from "@/app/(routes)/dashboard/_components/AppHeader";
import Footer from "@/components/Footer";

const CONTACT = {
  email: "sandeepsaini157219@gmail.com",
  phone: "9729907448",
  hours: "Mon – Fri, 9 AM – 6 PM",
  address: "Sector 12, Panchkula, Haryana, India",
};

type Category = {
  title: string;
  description: string;
  icon: LucideIcon;
  iconWrap: string;
};

const categories: Category[] = [
  {
    title: "Getting Started",
    description: "Set up your account and start your first consultation.",
    icon: UserRound,
    iconWrap: "bg-blue-50 text-blue-600",
  },
  {
    title: "AI Consultations",
    description: "Voice assistant, microphone and connection issues.",
    icon: Mic,
    iconWrap: "bg-purple-50 text-purple-600",
  },
  {
    title: "Credits & Billing",
    description: "Credits, payments and failed transactions.",
    icon: CreditCard,
    iconWrap: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Account & Privacy",
    description: "Profile, sign-in, data and deletion requests.",
    icon: ShieldCheck,
    iconWrap: "bg-orange-50 text-orange-600",
  },
];

const popularSearches = [
  { label: "Microphone", term: "microphone" },
  { label: "Credits", term: "credits" },
  { label: "Payment issues", term: "payment" },
  { label: "Account deletion", term: "deletion" },
];

const quickFixes = [
  {
    icon: Mic,
    title: "Allow microphone access",
    text: "Click the lock icon in the address bar and set Microphone to Allow.",
  },
  {
    icon: Wifi,
    title: "Check your connection",
    text: "Voice sessions need a steady internet connection. Try switching networks.",
  },
  {
    icon: Globe,
    title: "Use an up-to-date browser",
    text: "Latest Chrome, Edge, Safari or Firefox work best for voice.",
  },
  {
    icon: RefreshCw,
    title: "Refresh and retry",
    text: "Reload the consultation page and start the session again.",
  },
];

const rawFaqs = [
  // Getting Started
  {
    category: "Getting Started",
    question: "What is PearlDesk?",
    answer:
      "PearlDesk is an AI-powered dental assistance platform. You talk to an AI dental assistant by voice, get general dental information, and receive a summary of your consultation. It is a guidance tool and does not replace a dentist.",
  },
  {
    category: "Getting Started",
    question: "How do I start a consultation?",
    answer:
      "Sign in, open your dashboard, choose a dental assistant and open a consultation session. Allow microphone access when your browser asks, then simply start speaking.",
  },
  {
    category: "Getting Started",
    question: "Which dental assistants can I talk to?",
    answer:
      "Your dashboard lists the AI dental assistants currently available, each with their specialty and a short description. Pick the one that best matches your concern, for example general dentistry.",
  },
  {
    category: "Getting Started",
    question: "Can I access my previous consultations?",
    answer:
      "Yes. Past sessions are available from your dashboard. Open one to review its saved summary and consultation history.",
  },
  // AI Consultations
  {
    category: "AI Consultations",
    question: "Why is my AI voice consultation not starting?",
    answer:
      "Check your internet connection, microphone permission and browser version first. Then confirm your account has enough consultation credits and try again. If it still fails, contact support with a short description of what you see.",
  },
  {
    category: "AI Consultations",
    question: "Why is my microphone not working?",
    answer:
      "Make sure microphone access is allowed for PearlDesk in your browser. Check that the correct input device is selected in your operating system settings, close other apps that may be using the microphone, and refresh the page.",
  },
  {
    category: "AI Consultations",
    question: "Does PearlDesk provide professional dental advice?",
    answer:
      "No. PearlDesk provides AI-generated information for general purposes only. It cannot diagnose conditions or prescribe medication, and it does not replace advice from a qualified dentist.",
  },
  {
    category: "AI Consultations",
    question: "What should I do if the AI assistant disconnects?",
    answer:
      "Check your connection and start the consultation again. If disconnects keep happening, contact support and mention the approximate time, your browser and your device.",
  },
  {
    category: "AI Consultations",
    question: "What if I have a dental emergency?",
    answer:
      "Do not use PearlDesk for emergencies. For severe swelling, trouble breathing, heavy bleeding or an injury to the mouth or face, call 112 in India or your local emergency number, or go to the nearest emergency department immediately.",
  },
  // Credits & Billing
  {
    category: "Credits & Billing",
    question: "How are credits used?",
    answer:
      "Credits are used when you take part in AI consultation sessions. Your dashboard shows your current balance, where this is enabled for your account.",
  },
  {
    category: "Credits & Billing",
    question: "Why am I unable to start a consultation?",
    answer:
      "Some consultations need available credits. Check your balance on the dashboard. If it is zero, you may need to add credits where that option is available.",
  },
  {
    category: "Credits & Billing",
    question: "What should I do if a payment fails?",
    answer:
      "Check your payment method, internet connection and the transaction status with your bank or payment provider. If money was deducted but your credits did not update, email support with your transaction reference and registered email.",
  },
  // Account & Privacy
  {
    category: "Account & Privacy",
    question: "How can I update my profile or photo?",
    answer:
      "Open your profile settings from the profile menu to update your details. You can upload a profile photo in JPG, PNG or WebP format, up to 5 MB.",
  },
  {
    category: "Account & Privacy",
    question: "I can't sign in to my account. What should I do?",
    answer:
      "Double-check the email address you registered with, then try again. If the problem continues, contact support from that registered email so we can look into it.",
  },
  {
    category: "Account & Privacy",
    question: "Is my consultation information private?",
    answer:
      "We aim to protect your information with appropriate security measures. Please read our Privacy Policy for details on what we collect, how it is processed and stored, and which third-party services are involved.",
  },
  {
    category: "Account & Privacy",
    question: "How can I request account or data deletion?",
    answer:
      "Email our support team from your registered address and clearly state your deletion request. We may need to verify your identity before processing it.",
  },
];

const faqs = rawFaqs.map((faq, id) => ({ ...faq, id }));

const emailTips = [
  "Your registered email address",
  "What you were trying to do and what happened",
  "Your browser and device (e.g. Chrome on Windows)",
  "A screenshot or transaction reference, if relevant",
];

export default function HelpSupportPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqRef = useRef<HTMLElement>(null);

  const scrollToFaqs = () =>
    faqRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    faqs.forEach((f) => (map[f.category] = (map[f.category] ?? 0) + 1));
    return map;
  }, []);

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();

    return faqs.filter((faq) => {
      const matchesSearch =
        !q ||
        `${faq.question} ${faq.answer} ${faq.category}`
          .toLowerCase()
          .includes(q);
      const matchesCategory =
        activeCategory === "All" || faq.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const hasFilters = search.trim() !== "" || activeCategory !== "All";

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setOpenFaq(0);
  };

  const toggleCategory = (title: string) => {
    setActiveCategory((prev) => (prev === title ? "All" : title));
    setOpenFaq(null);
    scrollToFaqs();
  };

  const applySearch = (term: string) => {
    setSearch(term);
    setActiveCategory("All");
    setOpenFaq(null);
    scrollToFaqs();
  };

  return (
    <>
      <AppHeader />

      <main className="min-h-screen bg-slate-50 text-slate-800">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#F58A4A] via-[#F07832] to-[#E0601E] text-white">
          <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-black/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-2 lg:pb-24 lg:pt-20">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium backdrop-blur">
                <Headphones size={14} aria-hidden />
                PearlDesk Help Center
              </span>

              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                How can we help you today?
              </h1>

              <p className="mt-4 max-w-xl text-base leading-7 text-white/90">
                Find quick answers about AI consultations, credits and your
                account, or reach our support team when you need a hand.
              </p>

              {/* Search */}
              <div className="mt-8 max-w-xl">
                <label htmlFor="help-search" className="sr-only">
                  Search help articles
                </label>
                <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-xl shadow-orange-900/20 ring-1 ring-black/5 focus-within:ring-2 focus-within:ring-white/80">
                  <Search className="shrink-0 text-slate-400" size={20} />
                  <input
                    id="help-search"
                    type="text"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setOpenFaq(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") scrollToFaqs();
                    }}
                    placeholder="Search e.g. microphone, credits, payment…"
                    className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      aria-label="Clear search"
                      className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-white/80">Popular:</span>
                  {popularSearches.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => applySearch(item.term)}
                      className="rounded-full bg-white/15 px-3 py-1.5 font-medium text-white transition hover:bg-white/25"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* The one image */}
            <div className="hidden justify-center lg:flex">
              <Image
                src="/support-illustration.svg"
                alt="AI dental assistant chat with a voice waveform"
                width={560}
                height={480}
                priority
                unoptimized
                className="h-auto w-full max-w-md drop-shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* Emergency strip, overlapping the hero */}
        <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 sm:px-8">
          <div
            role="note"
            className="flex items-start gap-3 rounded-2xl border border-red-200 bg-white p-4 shadow-lg shadow-red-900/5 sm:items-center sm:p-5"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <AlertCircle size={22} aria-hidden />
            </span>
            <p className="text-sm leading-6 text-slate-600">
              <strong className="font-semibold text-red-700">
                Dental emergency?
              </strong>{" "}
              For severe swelling, trouble breathing, heavy bleeding or an
              injury, call <strong className="text-slate-900">112</strong>{" "}
              (India) or your local emergency number. PearlDesk is not an
              emergency service, so please don&apos;t wait for an AI response.
            </p>
          </div>
        </div>

        {/* Topics */}
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-slate-900">
              Browse by topic
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Pick a topic to filter the answers below. Select it again to see
              everything.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.title;

              return (
                <button
                  key={category.title}
                  type="button"
                  onClick={() => toggleCategory(category.title)}
                  aria-pressed={isActive}
                  className={`group rounded-2xl border bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07832] ${
                    isActive
                      ? "border-[#F07832] ring-2 ring-orange-100"
                      : "border-slate-200 hover:border-orange-300"
                  }`}
                >
                  <div
                    className={`mb-4 flex size-11 items-center justify-center rounded-xl ${category.iconWrap}`}
                  >
                    <Icon size={22} aria-hidden />
                  </div>

                  <h3 className="font-semibold text-slate-900">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {category.description}
                  </p>

                  <p className="mt-4 text-xs font-semibold text-[#F07832]">
                    {counts[category.title] ?? 0} answers
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* FAQs + quick fixes */}
        <section
          ref={faqRef}
          className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-16 sm:px-8"
        >
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Frequently asked questions
                  </h2>
                  <p className="mt-2 text-sm text-slate-500" aria-live="polite">
                    Showing {filteredFaqs.length} of {faqs.length} answers
                    {activeCategory !== "All" && ` in ${activeCategory}`}
                    {search.trim() && ` for “${search.trim()}”`}
                  </p>
                </div>

                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-sm font-medium text-[#F07832] transition hover:bg-orange-100"
                  >
                    Clear filters
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {filteredFaqs.length > 0 ? (
                  filteredFaqs.map((faq) => {
                    const isOpen = openFaq === faq.id;

                    return (
                      <div
                        key={faq.id}
                        className={`overflow-hidden rounded-2xl border bg-white transition-all ${
                          isOpen
                            ? "border-orange-200 shadow-md shadow-orange-900/5"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <h3>
                          <button
                            type="button"
                            id={`faq-btn-${faq.id}`}
                            aria-expanded={isOpen}
                            aria-controls={`faq-panel-${faq.id}`}
                            onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                            className="flex w-full items-center justify-between gap-4 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F07832]"
                          >
                            <span>
                              <span className="mb-1.5 block text-xs font-semibold text-[#F07832]">
                                {faq.category}
                              </span>
                              <span className="font-semibold text-slate-900">
                                {faq.question}
                              </span>
                            </span>

                            <ChevronDown
                              size={20}
                              aria-hidden
                              className={`shrink-0 text-slate-400 transition-transform duration-300 ${
                                isOpen ? "rotate-180 text-[#F07832]" : ""
                              }`}
                            />
                          </button>
                        </h3>

                        <div
                          id={`faq-panel-${faq.id}`}
                          role="region"
                          aria-labelledby={`faq-btn-${faq.id}`}
                          className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center">
                    <HelpCircle
                      size={38}
                      className="mx-auto text-slate-300"
                      aria-hidden
                    />
                    <h3 className="mt-4 font-semibold text-slate-900">
                      No results found
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                      Try a different search term, or contact our support team
                      below.
                    </p>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-5 text-sm font-semibold text-[#F07832] hover:underline"
                    >
                      Reset search
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="flex items-center gap-2 font-semibold text-slate-900">
                  <CheckCircle2
                    size={18}
                    className="text-emerald-600"
                    aria-hidden
                  />
                  Voice not working? Try this first
                </h3>

                <ol className="mt-5 space-y-4">
                  {quickFixes.map((step, i) => {
                    const Icon = step.icon;

                    return (
                      <li key={step.title} className="flex gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[#F07832]">
                          <Icon size={17} aria-hidden />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {i + 1}. {step.title}
                          </p>
                          <p className="mt-0.5 text-sm leading-6 text-slate-500">
                            {step.text}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="rounded-2xl bg-slate-900 p-6 text-white">
                <MessageCircle
                  size={22}
                  className="text-[#F58A4A]"
                  aria-hidden
                />
                <h3 className="mt-3 font-semibold">Didn&apos;t find it?</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-300">
                  Our team replies on business days ({CONTACT.hours}).
                </p>
                <a
                  href={`mailto:${CONTACT.email}?subject=PearlDesk%20Support%20Request`}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#F07832] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e86625]"
                >
                  <Send size={15} aria-hidden />
                  Email support
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* Contact */}
        <section className="border-t border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-orange-50 text-[#F07832]">
                <MessageCircle size={27} aria-hidden />
              </span>
              <h2 className="text-3xl font-bold text-slate-900">
                Still need help? Talk to us
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
                For technical issues, account questions or billing concerns,
                reach out and a real person from our team will get back to you.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {/* Email */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg">
                <span className="flex size-12 items-center justify-center rounded-xl bg-orange-50 text-[#F07832]">
                  <Mail size={23} aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold text-slate-900">
                  Email support
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Best for billing, account and technical issues.
                </p>
                <a
                  href={`mailto:${CONTACT.email}?subject=PearlDesk%20Support%20Request`}
                  className="mt-4 inline-flex items-center gap-2 break-all text-sm font-semibold text-[#F07832] hover:underline"
                >
                  {CONTACT.email}
                  <ExternalLink size={14} className="shrink-0" aria-hidden />
                </a>
              </div>

              {/* Phone */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
                <span className="flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Phone size={23} aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold text-slate-900">
                  Phone support
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Call us during support hours for direct assistance.
                </p>
                <a
                  href={`tel:+91${CONTACT.phone}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:underline"
                >
                  +91 {CONTACT.phone}
                  <ExternalLink size={14} aria-hidden />
                </a>
              </div>

              {/* Hours */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                <span className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Clock size={23} aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold text-slate-900">
                  Support hours
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  We respond to messages on business days.
                </p>
                <p className="mt-4 text-sm font-semibold text-blue-600">
                  {CONTACT.hours}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Indian Standard Time (IST)
                </p>
              </div>

              {/* Location */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg">
                <span className="flex size-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                  <MapPin size={23} aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold text-slate-900">
                  Our location
                </h3>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-700">
                  {CONTACT.address}
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sector+12+Panchkula+Haryana+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:underline"
                >
                  View on map
                  <ExternalLink size={14} aria-hidden />
                </a>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10 grid gap-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#F07832] to-[#E0601E] p-8 text-white sm:p-10 lg:grid-cols-2 lg:items-center">
              <div>
                <h3 className="text-2xl font-bold">
                  Get help faster with the right details
                </h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/90">
                  The more we know, the quicker we can solve it. Please include
                  the following in your message:
                </p>
                <ul className="mt-5 space-y-2.5">
                  {emailTips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-white"
                        aria-hidden
                      />
                      <span className="text-white/95">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:text-right">
                <a
                  href={`mailto:${CONTACT.email}?subject=PearlDesk%20Support%20Request`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#F07832] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-50"
                >
                  <Send size={17} aria-hidden />
                  Contact support
                </a>
                <p className="mt-3 text-xs text-white/80">
                  We&apos;ll reply during business hours.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
