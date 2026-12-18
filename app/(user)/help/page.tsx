"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  MessageCircle,
  Headphones,
  Mic,
  CreditCard,
  ShieldCheck,
  UserRound,
  ChevronDown,
  ChevronRight,
  Mail,
  Clock,
  Stethoscope,
  HelpCircle,
  AlertCircle,
  Send,
  FileText,
  ExternalLink,
} from "lucide-react";

const categories = [
  {
    title: "Getting Started",
    description: "Learn how to use MedAssist.",
    icon: UserRound,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "AI Consultations",
    description: "Voice assistant and consultation issues.",
    icon: Mic,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Credits & Billing",
    description: "Payments, credits, and subscriptions.",
    icon: CreditCard,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Account & Privacy",
    description: "Account security and personal data.",
    icon: ShieldCheck,
    color: "bg-orange-50 text-orange-600",
  },
];

const faqs = [
  {
    category: "Getting Started",
    question: "What is MedAssist?",
    answer:
      "MedAssist is an AI-powered healthcare assistance platform that lets you interact with AI medical assistants through voice-based conversations and receive general health information and consultation summaries.",
  },
  {
    category: "Getting Started",
    question: "How do I start a consultation?",
    answer:
      "Sign in to your account, open your dashboard, select a medical specialist, and open a consultation session. Allow microphone access when prompted and start speaking to the AI assistant.",
  },
  {
    category: "Getting Started",
    question: "Can I access my previous consultations?",
    answer:
      "Yes. Your available consultation sessions can be accessed from your dashboard. Open a previous session to review its saved information and available consultation history.",
  },
  {
    category: "AI Consultations",
    question: "Why is my AI voice consultation not starting?",
    answer:
      "Check your internet connection, microphone permissions, and browser compatibility. Also verify that your account has sufficient consultation credits and that the voice service is available.",
  },
  {
    category: "AI Consultations",
    question: "Why is my microphone not working?",
    answer:
      "Make sure you have allowed microphone access in your browser. Check your operating system microphone settings, ensure the correct input device is selected, and refresh the consultation page.",
  },
  {
    category: "AI Consultations",
    question: "Does MedAssist provide professional medical advice?",
    answer:
      "No. MedAssist provides AI-generated healthcare information for general informational purposes. It does not replace professional medical diagnosis, treatment, or advice from a qualified healthcare provider.",
  },
  {
    category: "AI Consultations",
    question: "What should I do if the AI assistant disconnects?",
    answer:
      "Check your internet connection and try starting the consultation again. If the problem continues, contact our support team and include the session details and a description of the issue.",
  },
  {
    category: "Credits & Billing",
    question: "Why am I unable to start a consultation?",
    answer:
      "Some consultation features may require available credits. Check your account balance and billing information. If your balance is zero, you may need to purchase additional credits if that option is available.",
  },
  {
    category: "Credits & Billing",
    question: "How can I check my available credits?",
    answer:
      "Open your MedAssist dashboard and look for the credits or account balance section, if enabled for your account.",
  },
  {
    category: "Credits & Billing",
    question: "What should I do if a payment fails?",
    answer:
      "Verify your payment method, internet connection, and transaction status with your payment provider. If money was deducted but credits were not updated, contact support with your transaction reference.",
  },
  {
    category: "Account & Privacy",
    question: "How can I update my account information?",
    answer:
      "Sign in to MedAssist and open your account or profile settings, where available, to review and update your personal information.",
  },
  {
    category: "Account & Privacy",
    question: "Is my consultation information private?",
    answer:
      "We aim to protect your information using appropriate security measures. Please review our Privacy Policy for details about information collection, processing, storage, and third-party services.",
  },
  {
    category: "Account & Privacy",
    question: "How can I request account or data deletion?",
    answer:
      "Contact our support team using the email address provided below. Include your registered email and clearly describe your deletion request. We may need to verify your identity before processing it.",
  },
];

export default function HelpSupportPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Stethoscope size={22} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              MedAssist
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium transition hover:bg-slate-100"
          >
            <ArrowLeft size={16} />
            Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 to-indigo-800 px-5 py-16 text-center text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Headphones size={28} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            How can we help you?
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
            Find answers to common questions, troubleshoot issues, or get in
            touch with our support team.
          </p>

          {/* Search */}
          <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lg">
            <Search className="shrink-0 text-slate-400" size={21} />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenFaq(null);
              }}
              placeholder="Search for help..."
              className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>
        </div>
      </section>

      {/* Support Categories */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-slate-900">Browse by topic</h2>
          <p className="mt-2 text-sm text-slate-500">
            Choose a category to find relevant answers.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.title}
                onClick={() => {
                  setActiveCategory(category.title);
                  setOpenFaq(null);
                }}
                className={`rounded-xl border bg-white p-5 text-left transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md ${
                  activeCategory === category.title
                    ? "border-blue-500 ring-2 ring-blue-100"
                    : "border-slate-200"
                }`}
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${category.color}`}
                >
                  <Icon size={22} />
                </div>

                <h3 className="font-semibold text-slate-900">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {category.description}
                </p>

                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-blue-600">
                  Explore
                  <ChevronRight size={16} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-5 pb-16 sm:px-8">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Find quick answers to common questions.
            </p>
          </div>

          <button
            onClick={() => {
              setActiveCategory("All");
              setSearch("");
              setOpenFaq(0);
            }}
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            Clear filters
          </button>
        </div>

        {/* Category filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          {["All", ...categories.map((category) => category.title)].map(
            (category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setOpenFaq(null);
                }}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeCategory === category
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                }`}
              >
                {category}
              </button>
            ),
          )}
        </div>

        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const originalIndex = faqs.indexOf(faq);
              const isOpen = openFaq === originalIndex;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : originalIndex)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <div>
                      <span className="mb-2 block text-xs font-medium text-blue-600">
                        {faq.category}
                      </span>
                      <span className="font-semibold text-slate-900">
                        {faq.question}
                      </span>
                    </div>

                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-slate-400 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white px-5 py-12 text-center">
              <HelpCircle size={35} className="mx-auto text-slate-300" />
              <h3 className="mt-4 font-semibold text-slate-900">
                No results found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try another search term or choose a different category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Support */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <MessageCircle size={27} />
            </div>

            <h2 className="text-3xl font-bold text-slate-900">
              Still need help?
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
              Couldn't find the answer you were looking for? Our support team is
              here to help you with technical issues, account questions, and
              billing concerns.
            </p>

            <div className="mt-8 grid gap-4 text-left sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Mail size={22} />
                </div>

                <h3 className="mt-4 font-semibold text-slate-900">
                  Email Support
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Send us your questions or describe the issue you're
                  experiencing.
                </p>

                <a
                  href="mailto:support@medassist.com?subject=MedAssist%20Support%20Request"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline"
                >
                  support@medassist.com
                  <ExternalLink size={14} />
                </a>
              </div>

              <div className="rounded-xl border border-slate-200 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Clock size={22} />
                </div>

                <h3 className="mt-4 font-semibold text-slate-900">
                  Support Availability
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Contact us by email. Our team will respond as soon as possible
                  during support hours.
                </p>

                <p className="mt-4 text-sm font-semibold text-emerald-600">
                  Email support available
                </p>
              </div>
            </div>

            <a
              href="mailto:support@medassist.com?subject=MedAssist%20Support%20Request"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              <Send size={17} />
              Contact Support
            </a>
          </div>
        </div>
      </section>

      {/* Medical Emergency Notice */}
      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5">
          <AlertCircle className="mt-0.5 shrink-0 text-red-600" size={22} />
          <div>
            <h3 className="font-semibold text-red-900">Medical Emergency?</h3>
            <p className="mt-1 text-sm leading-6 text-red-800">
              MedAssist is not an emergency medical service. If you are
              experiencing a medical emergency, contact your local emergency
              services or visit the nearest emergency department immediately. Do
              not wait for an AI response.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} MedAssist. All rights reserved.</p>

          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/terms" className="hover:text-blue-600">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="hover:text-blue-600">
              Privacy Policy
            </Link>
            <Link href="/help" className="font-medium text-blue-600">
              Help & Support
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
