"use client";

import Link from "next/link";
import { useContext } from "react";
import { toast } from "sonner";
import {
  ArrowLeft,
  ShieldCheck,
  Stethoscope,
  FileText,
  AlertTriangle,
  CreditCard,
  UserCheck,
  Scale,
  HeartPulse,
} from "lucide-react";

import { UserDetailContext } from "@/context/UserDetailContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    icon: FileText,
    content: (
      <>
        By accessing or using PearlDesk, you agree to these Terms and
        Conditions. If you do not agree with any part of these terms, please
        discontinue using our platform.
      </>
    ),
  },
  {
    id: "services",
    title: "2. Description of Services",
    icon: Stethoscope,
    content: (
      <>
        PearlDesk is an AI-powered healthcare assistance platform that provides
        voice-based interactions, general health information, and AI-generated
        consultation summaries. Our platform is designed to support users in
        understanding health-related topics.
      </>
    ),
  },
  {
    id: "medical-disclaimer",
    title: "3. Medical Disclaimer",
    icon: AlertTriangle,
    content: (
      <>
        <strong>
          PearlDesk is not a substitute for professional medical advice,
          diagnosis, or treatment.
        </strong>{" "}
        Our AI-generated responses may contain inaccuracies or incomplete
        information.
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Always consult a qualified healthcare professional for medical
            concerns.
          </li>
          <li>
            Do not disregard professional medical advice based on AI-generated
            information.
          </li>
          <li>Do not use PearlDesk for medical emergencies.</li>
          <li>
            For emergencies, contact your local emergency services immediately.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "account",
    title: "4. User Accounts and Responsibilities",
    icon: UserCheck,
    content: (
      <>
        You are responsible for maintaining the confidentiality of your account
        credentials and all activities performed through your account. You agree
        to:
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Provide accurate and up-to-date registration information.</li>
          <li>Keep your login credentials secure.</li>
          <li>Use the platform only for lawful purposes.</li>
          <li>Not attempt to disrupt, exploit, or misuse the platform.</li>
          <li>
            Not impersonate another individual or provide misleading
            information.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "privacy",
    title: "5. Health Information and Privacy",
    icon: ShieldCheck,
    content: (
      <>
        You may provide health-related information during AI consultations. We
        handle such information according to our Privacy Policy and applicable
        data protection laws. Please avoid sharing unnecessary sensitive
        personal information.
      </>
    ),
  },
  {
    id: "ai",
    title: "6. AI-Generated Content",
    icon: Stethoscope,
    content: (
      <>
        PearlDesk uses artificial intelligence and third-party services to
        provide conversational experiences. AI-generated information is provided
        for informational purposes and may not always be accurate, complete, or
        appropriate for your individual circumstances.
      </>
    ),
  },
  {
    id: "billing",
    title: "7. Credits and Payments",
    icon: CreditCard,
    content: (
      <>
        Certain features may require credits or paid subscriptions. If
        applicable:
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Available credits may be required to access voice consultations.
          </li>
          <li>Pricing and payment terms will be displayed before purchase.</li>
          <li>
            Credits and subscriptions are subject to the applicable purchase and
            refund policies.
          </li>
          <li>
            We reserve the right to modify our pricing with appropriate notice.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "availability",
    title: "8. Service Availability",
    content: (
      <>
        We aim to keep PearlDesk available and reliable. However, we do not
        guarantee uninterrupted access. Maintenance, technical failures,
        third-party service outages, or other circumstances may temporarily
        affect availability.
      </>
    ),
  },
  {
    id: "liability",
    title: "9. Limitation of Liability",
    icon: Scale,
    content: (
      <>
        To the extent permitted by applicable law, PearlDesk and its operators
        shall not be liable for indirect, incidental, or consequential damages
        arising from your use of the platform, reliance on AI-generated
        information, or temporary service interruptions.
      </>
    ),
  },
  {
    id: "termination",
    title: "10. Account Suspension and Termination",
    content: (
      <>
        We reserve the right to suspend or terminate accounts that violate these
        terms, misuse the platform, or create security or operational risks. You
        may stop using the service at any time.
      </>
    ),
  },
  {
    id: "changes",
    title: "11. Changes to These Terms",
    content: (
      <>
        We may update these Terms and Conditions from time to time. Updated
        terms will be published on this page with a revised effective date.
        Continued use of PearlDesk after changes means you accept the updated
        terms, to the extent permitted by law.
      </>
    ),
  },
  {
    id: "law",
    title: "12. Governing Law",
    content: (
      <>
        These terms shall be governed by the applicable laws of India. Any
        disputes shall be subject to the jurisdiction of the competent courts in
        India, subject to applicable law.
      </>
    ),
  },
];

export default function TermsPage() {
  const { userDetail, loading, refreshUser, signOut } =
    useContext(UserDetailContext);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-950 to-slate-900 px-5 py-16 text-slate-800 sm:px-8 dark:text-slate-300">
        <div className="mx-auto max-w-4xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-2 text-sm">
            <FileText size={16} />
            Legal Information
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-700 sm:text-5xl dark:text-slate-200">
            Terms & Conditions
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            Please read these terms carefully before using PearlDesk. They
            explain your rights, responsibilities, and the conditions governing
            your use of our AI healthcare platform.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Effective Date: December 18, 2026
          </p>
        </div>
      </section>

      {/* Important Notice */}
      <section className="mx-auto -mt-6 max-w-4xl px-5 sm:px-8">
        <div className="rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm">
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 shrink-0 text-blue-500"
              size={22}
            />
            <div>
              <h2 className="font-semibold text-slate-700 dark:text-slate-200">
                Important Medical Notice
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                PearlDesk provides AI-powered healthcare information, not
                professional medical diagnosis or treatment. Always seek advice
                from a qualified healthcare provider.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <div className="mb-10 rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm">
          <h2 className="mb-4 font-semibold text-slate-700 dark:text-slate-200">
            Table of Contents
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-sm text-slate-700 transition hover:text-slate-950 hover:underline"
              >
                {section.title}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm sm:p-8"
              >
                <div className="mb-4 flex items-center gap-3">
                  {Icon && (
                    <div className="flex size-10 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                      <Icon size={20} />
                    </div>
                  )}
                  <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200 sm:text-xl">
                    {section.title}
                  </h2>
                </div>

                <div className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                  {section.content}
                </div>
              </article>
            );
          })}
        </div>

        {/* Contact */}
        <div className="mt-10 rounded-2xl border border-neutral-200 bg-white/60 p-5 shadow-sm backdrop-blur-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300">
            Questions About These Terms?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            If you have questions about these Terms and Conditions, please
            contact our support team.
          </p>
          <a
            href="mailto:support@pearl Desk.com"
            className="mt-4 inline-block font-semibold text-blue-500 hover:underline"
          >
            support@pearldesk.com
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
