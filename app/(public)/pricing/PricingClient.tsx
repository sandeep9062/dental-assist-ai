"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

type Plan = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  interval: string;
  features: string[];
  cta: string;
  href: string;
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
};

// Fallback plans in case API fails
const FALLBACK_PLANS: Plan[] = [
  {
    id: 1,
    name: "Free",
    slug: "free",
    description: "Get started with your personal AI dental assistant.",
    price: 0,
    currency: "INR",
    interval: "month",
    features: [
      "3 free consultations per month",
      "AI dental guidance",
      "Basic consultation history",
      "Appointment booking assistance",
    ],
    cta: "Get Started",
    href: "/sign-up",
    isActive: true,
    isFeatured: false,
    sortOrder: 1,
  },
  {
    id: 2,
    name: "Plus",
    slug: "plus",
    description: "More consultations and advanced AI assistance.",
    price: 49900,
    currency: "INR",
    interval: "month",
    features: [
      "Unlimited consultations",
      "Advanced AI dental guidance",
      "Detailed consultation reports",
      "Complete consultation history",
      "Priority support",
    ],
    cta: "Upgrade to Plus",
    href: "/dashboard",
    isActive: true,
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: 3,
    name: "Clinic",
    slug: "clinic",
    description: "Bring AI-powered assistance to your dental clinic.",
    price: 0,
    currency: "INR",
    interval: "custom",
    features: [
      "AI dental assistant for your clinic",
      "Patient appointment management",
      "Clinic-specific AI assistant",
      "Patient interaction management",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    href: "/contact",
    isActive: true,
    isFeatured: false,
    sortOrder: 3,
  },
];

const periodLabel = (interval: string) =>
  (
    ({
      month: "per month",
      year: "per year",
      forever: "forever",
      custom: "per clinic",
    }) as Record<string, string>
  )[interval] || interval;

const priceLabel = (p: Plan) => {
  if (p.price === 0 && p.interval === "custom") return "Custom";
  if (p.price === 0) return "₹0";

  return `₹${(p.price / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
};

const PricingPage = () => {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const loadPlans = async () => {
      try {
        const res = await fetch("/api/plans", {
          method: "GET",
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to load plans");
        }

        const data = await res.json();

        const dbPlans: Plan[] = Array.isArray(data?.plans) ? data.plans : [];

        if (!cancelled) {
          setPlans(dbPlans.length > 0 ? dbPlans : FALLBACK_PLANS);
        }
      } catch (error) {
        console.error("Error loading pricing plans:", error);

        if (!cancelled) {
          setPlans(FALLBACK_PLANS);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadPlans();

    return () => {
      cancelled = true;
    };
  }, []);

  const activePlans = plans
    .filter((p) => p.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const FAQS = [
    {
      q: "Does the assistant give a diagnosis?",
      a: "No. It offers general guidance and helps you book a visit. Only a dentist can diagnose a problem. In an emergency, call your local emergency number.",
    },
    {
      q: "Can I switch or cancel my plan any time?",
      a: "Yes. You can move between plans or cancel whenever you like, and you keep access until the end of your billing period.",
    },
    {
      q: "What happens when I use my 3 free consultations?",
      a: "You can still view your history and reports. To start a new consultation, wait until next month or upgrade to Plus.",
    },
    {
      q: "Is my dental information private?",
      a: "Your conversations are tied to your account and are only used to provide the service. See our privacy policy for details on how data is stored and protected.",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-10 md:px-6 md:py-16">
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-56 w-[min(90vw,48rem)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
        />

        {/* Header */}
        <header className="mx-auto max-w-2xl text-center">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-slate-700 md:text-5xl dark:text-slate-300">
            Simple, honest pricing
          </h1>

          <p className="mt-4 text-pretty text-base leading-relaxed text-neutral-600 md:text-lg dark:text-neutral-400">
            Start free. Upgrade only when you need more consultations or want to
            bring the assistant to your clinic.
          </p>

          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
        </header>

        {/* Plans */}
        <ul className="mx-auto mt-12 grid max-w-5xl gap-6 md:mt-16 md:grid-cols-3 md:items-stretch">
          {loading
            ? FALLBACK_PLANS.map((plan) => (
                <li
                  key={plan.slug}
                  className="h-80 animate-pulse rounded-2xl bg-neutral-100 dark:bg-neutral-900"
                />
              ))
            : activePlans.map((plan) => (
                <li key={plan.slug} className="flex">
                  <article
                    className={cn(
                      "relative flex w-full flex-col rounded-2xl border p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1",
                      plan.isFeatured
                        ? "border-blue-500/50 bg-white/80 shadow-xl shadow-blue-500/10 dark:bg-neutral-900/80"
                        : "border-neutral-200 bg-white/60 shadow-sm hover:border-blue-500/30 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900/60",
                    )}
                  >
                    {plan.isFeatured && (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 mx-auto h-px w-32 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
                        />

                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-500 px-3 py-1 text-xs font-medium text-white shadow-sm">
                          Most popular
                        </span>
                      </>
                    )}

                    <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
                      {plan.name}
                    </h2>

                    <p className="mt-1 min-h-10 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {plan.description}
                    </p>

                    <p className="mt-5 flex items-baseline gap-1.5">
                      <span className="text-4xl font-bold tracking-tight text-slate-700 dark:text-slate-100">
                        {priceLabel(plan)}
                      </span>

                      <span className="text-sm text-neutral-500">
                        {periodLabel(plan.interval)}
                      </span>
                    </p>

                    <Button
                      asChild
                      size="lg"
                      variant={plan.isFeatured ? "default" : "outline"}
                      className="mt-6 w-full transition-all duration-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2"
                    >
                      <Link href={plan.href}>{plan.cta}</Link>
                    </Button>

                    <ul className="mt-6 space-y-3 border-t border-neutral-200 pt-6 text-sm dark:border-neutral-800">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-neutral-700 dark:text-neutral-300"
                        >
                          <Check
                            className="mt-0.5 size-4 shrink-0 text-blue-500"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
        </ul>

        {/* Disclaimer */}
        <p className="mx-auto mt-8 flex max-w-md items-start justify-center gap-2 text-center text-xs leading-relaxed text-neutral-500">
          <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <span>
            The assistant helps with scheduling and general guidance. It does
            not give dental diagnoses.
          </span>
        </p>

        {/* FAQ */}
        <section
          aria-labelledby="faq-title"
          className="mx-auto mt-16 max-w-2xl md:mt-24"
        >
          <h2
            id="faq-title"
            className="text-center text-2xl font-bold tracking-tight text-slate-700 md:text-3xl dark:text-slate-300"
          >
            Frequently asked questions
          </h2>

          <div className="mt-8 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-neutral-200 bg-white/60 px-5 py-4 backdrop-blur-sm transition-colors open:border-blue-500/30 dark:border-neutral-800 dark:bg-neutral-900/60"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-200 [&::-webkit-details-marker]:hidden">
                  {item.q}

                  <span
                    aria-hidden="true"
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
      </div>

      <Footer />
    </>
  );
};

export default PricingPage;
