"use client";

import { useState } from "react";
import Link from "next/link";
import {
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
  HelpCircle,
  AlertCircle,
  Send,
  ExternalLink,
  Phone,
  MapPin,
} from "lucide-react";

import AppHeader from "@/app/(routes)/dashboard/_components/AppHeader";
import Footer from "@/components/Footer";

const CONTACT = {
  email: "sandeepsaini157219@gmail.com",
  phone: "9729907448",
  hours: "Mon – Fri, 9 AM – 6 PM",
  address: "Sector 12, Panchkula, Haryana, India",
};

const categories = [
  {
    title: "Getting Started",
    description: "Learn how to use PearlDesk.",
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
    question: "What is PearlDesk?",
    answer:
      "PearlDesk is an AI-powered dental assistance platform that lets you interact with AI dental assistants through voice-based conversations and receive general dental information and consultation summaries.",
  },
  {
    category: "Getting Started",
    question: "How do I start a consultation?",
    answer:
      "Sign in to your account, open your dashboard, select a dental professional, and open a consultation session. Allow microphone access when prompted and start speaking to the AI assistant.",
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
    question: "Does PearlDesk provide professional dental advice?",
    answer:
      "No. PearlDesk provides AI-generated dental information for general informational purposes. It does not replace professional dental diagnosis, treatment, or advice from a qualified dentist.",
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
      "Open your PearlDesk dashboard and look for the credits or account balance section, if enabled for your account.",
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
      "Sign in to PearlDesk and open your account or profile settings, where available, to review and update your personal information.",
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
    <>
      <AppHeader />

      <main className="min-h-screen bg-slate-50 text-slate-800">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#F07832] to-[#e86625] px-5 py-16 text-center text-white sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Headphones size={28} />
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              How can we help you?
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/90 sm:text-base">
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
            <h2 className="text-2xl font-bold text-slate-900">
              Browse by topic
            </h2>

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
                  className={`rounded-xl border bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-orange-300 hover:shadow-md ${
                    activeCategory === category.title
                      ? "border-[#F07832] ring-2 ring-orange-100"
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

                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-[#F07832]">
                    Explore
                    <ChevronRight size={16} />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* FAQs */}
        <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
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
              className="text-sm font-medium text-[#F07832] hover:underline"
            >
              Clear filters
            </button>
          </div>

          {/* Category Filters */}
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
                      ? "bg-[#F07832] text-white shadow-md shadow-orange-200"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-orange-50 hover:text-[#F07832]"
                  }`}
                >
                  {category}
                </button>
              ),
            )}
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-3">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const originalIndex = faqs.indexOf(faq);
                const isOpen = openFaq === originalIndex;

                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-sm"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : originalIndex)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                      aria-expanded={isOpen}
                    >
                      <div>
                        <span className="mb-2 block text-xs font-medium text-[#F07832]">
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
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#F07832]">
                <MessageCircle size={27} />
              </div>

              <h2 className="text-3xl font-bold text-slate-900">
                Still need help?
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
                Couldn't find the answer you were looking for? Contact our
                support team for assistance with technical issues, account
                questions, and billing concerns.
              </p>
            </div>

            {/* Contact Information Cards */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {/* Email */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#F07832]">
                  <Mail size={23} />
                </div>

                <h3 className="mt-5 font-semibold text-slate-900">
                  Email Support
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Send us your questions or describe the issue you're
                  experiencing.
                </p>

                <a
                  href={`mailto:${CONTACT.email}?subject=PearlDesk%20Support%20Request`}
                  className="mt-4 inline-flex items-center gap-2 break-all text-sm font-semibold text-[#F07832] hover:underline"
                >
                  {CONTACT.email}
                  <ExternalLink size={14} className="shrink-0" />
                </a>
              </div>

              {/* Phone */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Phone size={23} />
                </div>

                <h3 className="mt-5 font-semibold text-slate-900">
                  Phone Support
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Reach out to us directly for support and assistance.
                </p>

                <a
                  href={`tel:+91${CONTACT.phone}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:underline"
                >
                  +91 {CONTACT.phone}
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* Support Hours */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Clock size={23} />
                </div>

                <h3 className="mt-5 font-semibold text-slate-900">
                  Support Hours
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Our support team is available during the following hours.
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
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                  <MapPin size={23} />
                </div>

                <h3 className="mt-5 font-semibold text-slate-900">
                  Our Location
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Find us in Panchkula, Haryana, India.
                </p>

                <p className="mt-3 text-sm font-medium leading-6 text-slate-700">
                  {CONTACT.address}
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sector+12+Panchkula+Haryana+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:underline"
                >
                  View Location
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Contact CTA */}
            <div className="mt-10 overflow-hidden rounded-2xl bg-gradient-to-r from-[#F07832] to-[#e86625] px-6 py-10 text-center text-white sm:px-10">
              <h3 className="text-2xl font-bold">
                Need personalized assistance?
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-white/90">
                We're happy to help. Send us an email and our support team will
                get back to you during business hours.
              </p>

              <a
                href={`mailto:${CONTACT.email}?subject=PearlDesk%20Support%20Request`}
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#F07832] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-50"
              >
                <Send size={17} />
                Contact Support
              </a>
            </div>
          </div>
        </section>

        {/* Dental Emergency Notice */}
        <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5">
            <AlertCircle className="mt-0.5 shrink-0 text-red-600" size={22} />

            <div>
              <h3 className="font-semibold text-red-900">Dental Emergency?</h3>

              <p className="mt-1 text-sm leading-6 text-red-800">
                PearlDesk is not an emergency dental service. If you are
                experiencing a dental emergency, contact your local emergency
                services or visit the nearest emergency department immediately.
                Do not wait for an AI response.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
