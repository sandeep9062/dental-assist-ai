"use client";

import Link from "next/link";
import { useContext } from "react";
import { ArrowRight, Check, Crown, Flame, GraduationCap, ShieldCheck, Sparkles } from "lucide-react";

import { UserDetailContext } from "@/context/UserDetailContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const PRICING_PLANS = [
  {
    id: "free",
    name: "Free",
    description: "Get started with AI dental guidance",
    price: "$0",
    billing: "/mo",
    features: [
      "3 AI consultations per month",
      "Basic symptom checking",
      "General dental guidance",
      "Email support",
    ],
    highlighted: false,
    popular: false,
    cta: "Get Started",
    href: "/sign-in",
  },
  {
    id: "pro",
    name: "Pro",
    description: "For individuals who need ongoing care",
    price: "$19",
    billing: "/mo",
    features: [
      "Unlimited AI consultations",
      "Advanced symptom analysis",
      "Voice-enabled sessions",
      "Medical report generation",
      "Priority email support",
    ],
    highlighted: true,
    popular: true,
    cta: "Start Free Trial",
    href: "/sign-in",
  },
  {
    id: "premium",
    name: "Premium",
    description: "For families and power users",
    price: "$49",
    billing: "/mo",
    features: [
      "Everything in Pro, plus:",
      "Unlimited family members",
      "Dental records storage",
      "24/7 priority support",
      "Early access to new features",
    ],
    highlighted: false,
    popular: false,
    cta: "Get Premium",
    href: "/sign-in",
  },
];

const PLAN_FEATURES = [
  { id: "consultations", label: "AI consultations", free: "3/month", pro: "Unlimited", premium: "Unlimited" },
  { id: "voice", label: "Voice-enabled sessions", free: false, pro: true, premium: true },
  { id: "report", label: "Medical report generation", free: false, pro: true, premium: true },
  { id: "family", label: "Family members", free: "1", pro: "1", premium: "Unlimited" },
  { id: "records", label: "Dental records storage", free: false, pro: false, premium: true },
  { id: "support", label: "Support", free: "Email", pro: "Priority email", premium: "24/7 Priority" },
];

const FAQS = [
  {
    question: "Can I change my plan later?",
    answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and billing is adjusted proportionally.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes, the Pro plan comes with a 7-day free trial. No credit card required to start.",
  },
  {
    question: "What happens if I cancel?",
    answer: "You'll keep access to your paid features until the end of your current billing period, then your account reverts to the Free plan.",
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. All data is encrypted in transit and at rest. We never share your health information with third parties.",
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer pro-rated refunds for unused time on annual plans. Contact support for assistance.",
  },
];

const PLAN_FEATURES_MAP: Record<string, (string | boolean)[]> = {
  consultations: ["3/month", "Unlimited", "Unlimited"],
  voice: [false, true, true],
  report: [false, true, true],
  family: ["1", "1", "Unlimited"],
  records: [false, false, true],
  support: ["Email", "Priority email", "24/7 Priority"],
};

function cn(...classes: (string | undefined | null | boolean)[]): string {
  return classes.filter(Boolean).join(" ");
}

export default function PricingPage() {
  const { userDetail } = useContext(UserDetailContext);

  return (
    <main className="min-h-screen overflow-hidden bg-[#FFFBF7] text-slate-800">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#FFF3E8] py-20 lg:py-32 px-6">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-amber-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm">
              <Sparkles size={17} />
              Simple, transparent pricing
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Simple pricing for
              <span className="text-[#F07832]"> every smile </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Choose the plan that fits your dental care needs. Start free and
              upgrade anytime.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-xl bg-[#F07832] px-8 py-4 font-semibold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-[#E86620]"
              >
                <Link href={userDetail ? "/dashboard" : "/sign-in"}>
                  {userDetail ? "Open Dashboard" : "Get Started Free"}
                </Link>
              </Button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-8 py-4 font-semibold text-slate-700 transition hover:border-orange-400 hover:text-[#E86620]"
              >
                Talk to Sales <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-green-600" />
                Secure payments
              </div>
              <div className="flex items-center gap-2">
                <Flame size={18} className="text-[#F07832]" />
                Cancel anytime
              </div>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-8 rounded-full bg-orange-200/50 blur-3xl" />

            <div className="relative rounded-[2.5rem] border border-white bg-white/70 p-5 shadow-2xl shadow-orange-100/70 backdrop-blur">
              <div className="relative overflow-hidden rounded-[2rem] bg-[#FFF4E9] p-8">
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="rounded-xl bg-white p-4 shadow-sm border border-orange-100"
                    />
                  ))}
                </div>
              </div>

              <div className="absolute -left-5 top-16 flex items-center gap-3 rounded-2xl border border-orange-100 bg-white p-4 shadow-xl">
                <div className="rounded-xl bg-orange-100 p-3 text-[#F07832]">
                  <Crown size={23} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Popular choice</p>
                  <p className="text-xs text-slate-500">Pro plan</p>
                </div>
              </div>

              <div className="absolute -bottom-5 right-5 flex items-center gap-3 rounded-2xl border border-green-100 bg-white p-4 shadow-xl">
                <div className="rounded-xl bg-green-100 p-3 text-green-600">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Secure checkout</p>
                  <p className="text-xs text-slate-500">Encrypted payments</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#E86620]">
              <Sparkles size={15} />
              Choose your plan
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Pick the right plan for you
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              All plans include access to our AI dental assistant. Upgrade
              anytime for more features.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
            {PRICING_PLANS.map((plan) => {
              const isPopular = plan.popular;
              return (
                <div
                  key={plan.id}
                  className={cn(
                    "relative flex flex-col rounded-3xl p-8 transition duration-300",
                    isPopular
                      ? "ring-4 ring-[#F07832] bg-white shadow-2xl shadow-orange-200/70"
                      : "border border-orange-100 bg-white hover:border-orange-300 hover:shadow-xl hover:shadow-orange-100/60 dark:border-neutral-800 dark:bg-neutral-900"
                  )}
                >
                  {isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-[#F07832] px-4 py-1.5 text-xs font-bold text-white shadow-lg">
                      <Flame size={12} />
                      Most Popular
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-neutral-400">
                      {plan.description}
                    </p>
                  </div>

                  <div className="mb-8">
                    <span className="text-4xl font-extrabold text-slate-900 dark:text-white">
                      {plan.price}
                    </span>
                    <span className="text-base font-medium text-slate-500 dark:text-neutral-400">
                      {plan.billing}
                    </span>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 dark:text-neutral-400">
                        <Check size={16} className="text-[#F07832] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    size="lg"
                    className={cn(
                      "w-full rounded-xl px-8 py-4 font-semibold transition hover:-translate-y-0.5",
                      isPopular
                        ? "bg-[#F07832] text-white shadow-lg shadow-orange-200 hover:bg-[#E86620]"
                        : "border border-orange-200 bg-white text-[#F07832] hover:bg-orange-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-orange-300 dark:hover:bg-neutral-700"
                    )}
                  >
                    <Link href={plan.href}>{plan.cta}</Link>
                  </Button>

                  {!isPopular && (
                    <p className="mt-4 text-xs text-center text-slate-500 dark:text-neutral-500">
                      No credit card required
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="px-6 py-20 lg:py-28 border-t border-orange-100 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Compare all features
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              See what each plan includes side by side.
            </p>
          </div>

          <div className="overflow-x-auto border border-orange-100 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-orange-100">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-neutral-400">
                    Feature
                  </th>
                  {PRICING_PLANS.map((plan) => (
                    <th
                      key={plan.id}
                      className={`px-6 py-4 text-sm font-semibold text-center ${plan.highlighted ? "text-[#F07832]" : "text-slate-600 dark:text-neutral-400"} ${plan.highlighted ? "ring-2 ring-[#F07832] px-8 py-4" : ""}`}
                    >
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PLAN_FEATURES.map((feature) => (
                  <tr key={feature.id} className="border-b border-orange-50/50 last:border-0">
                    <td className="px-6 py-4 text-sm text-slate-700 dark:text-neutral-300 font-medium">
                      {feature.label}
                    </td>
                    {PLAN_FEATURES_MAP[feature.id]?.map((val, i) => (
                      <td
                        key={i}
                        className={`px-6 py-4 text-center ${i === 1 ? "bg-orange-50 dark:bg-neutral-800/50" : ""}`}
                      >
                        {typeof val === "boolean" ? (
                          <span className="inline-flex items-center justify-center gap-1.5 text-xs font-medium">
                            {val ? (
                              <Check size={14} className="text-green-600" />
                            ) : (
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                            )}
                            {val ? "Included" : "Not included"}
                          </span>
                        ) : (
                          <span className="text-sm text-slate-600 dark:text-neutral-400">{val}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20 lg:py-28 bg-[#FFFBF7]">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Everything you need to know about pricing and plans.
            </p>
          </div>

          <div className="mx-auto max-w-2xl space-y-4">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition hover:border-orange-300 dark:border-neutral-800 dark:bg-neutral-800"
              >
                <button
                  className="flex w-full items-center justify-between py-2 text-left text-lg font-semibold text-slate-900 dark:text-white outline-none hover:text-[#F07832] transition-colors"
                  aria-expanded={false}
                  aria-controls={`faq-${idx}`}
                >
                  {faq.question}
                </button>
                <div
                  id={`faq-${idx}`}
                  hidden
                  className="mt-4 pt-4 border-t border-orange-50/50 text-sm text-slate-600 dark:text-neutral-400 leading-relaxed"
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#172B45] px-7 py-12 text-white shadow-xl shadow-slate-200 sm:px-12 lg:px-16">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-orange-300">
                <GraduationCap size={19} />
                <span className="text-sm font-bold uppercase tracking-widest">
                  Ready to get started?
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Start your journey today
              </h2>

              <p className="mt-4 leading-7 text-slate-300">
                Join thousands of patients using PearlDesk for AI-powered dental
                guidance and appointment booking.
              </p>
            </div>

            <Link
              href={userDetail ? "/dashboard" : "/sign-in"}
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#F07832] px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#E86620]"
            >
              Get Started <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}