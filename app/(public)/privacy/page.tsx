import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  LockKeyhole,
  Database,
  Mic,
  Brain,
  UserCheck,
  Cookie,
  Mail,
  FileText,
  Eye,
} from "lucide-react";

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    icon: ShieldCheck,
    content: (
      <>
        Welcome to MedAssist. We respect your privacy and are committed to
        protecting your personal information. This Privacy Policy explains how
        we collect, use, store, and protect information when you use our
        AI-powered healthcare assistance platform.
      </>
    ),
  },
  {
    id: "information",
    title: "2. Information We Collect",
    icon: Database,
    content: (
      <>
        Depending on how you use MedAssist, we may collect the following
        categories of information:
        <h3 className="mt-4 font-semibold text-slate-800">
          Personal Information
        </h3>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>Name and email address.</li>
          <li>Phone number, if provided.</li>
          <li>Account credentials and authentication information.</li>
        </ul>
        <h3 className="mt-4 font-semibold text-slate-800">
          Health and Consultation Information
        </h3>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            Health-related questions and information you voluntarily share.
          </li>
          <li>AI consultation conversations and generated summaries.</li>
          <li>Selected medical specialist and consultation preferences.</li>
        </ul>
        <h3 className="mt-4 font-semibold text-slate-800">
          Technical Information
        </h3>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>Browser type and device information.</li>
          <li>IP address and technical logs, where collected.</li>
          <li>Usage activity and application performance information.</li>
        </ul>
      </>
    ),
  },
  {
    id: "usage",
    title: "3. How We Use Your Information",
    icon: Eye,
    content: (
      <>
        We may use collected information for the following purposes:
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Create and manage your account.</li>
          <li>Provide AI-powered healthcare conversations.</li>
          <li>Generate consultation summaries and maintain session history.</li>
          <li>Improve application performance and user experience.</li>
          <li>Provide customer support and respond to inquiries.</li>
          <li>Maintain platform security and prevent misuse.</li>
          <li>Manage credits, subscriptions, and payments where applicable.</li>
          <li>Meet applicable legal and regulatory obligations.</li>
        </ul>
      </>
    ),
  },
  {
    id: "voice",
    title: "4. Voice Conversations and AI Processing",
    icon: Mic,
    content: (
      <>
        MedAssist provides voice-based AI consultation features. When you use
        these features, your voice input may be processed by third-party voice
        and AI service providers, including Vapi, to enable real-time
        conversations.
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Voice input may be transmitted for speech recognition and AI
            processing.
          </li>
          <li>
            Conversation content may be processed to generate AI responses.
          </li>
          <li>
            Consultation information may be stored in your session history.
          </li>
          <li>
            Third-party providers may process information according to their own
            privacy policies and contractual arrangements.
          </li>
        </ul>
        We do not promise that voice recordings are retained or deleted in any
        particular way unless this is confirmed by the relevant provider
        configuration and applicable agreements.
      </>
    ),
  },
  {
    id: "ai",
    title: "5. Artificial Intelligence",
    icon: Brain,
    content: (
      <>
        Our platform uses artificial intelligence to generate conversational
        responses and healthcare-related information. Information you submit may
        be processed by AI service providers to deliver these features.
        AI-generated responses may be inaccurate or incomplete and should not be
        treated as professional medical advice.
      </>
    ),
  },
  {
    id: "sharing",
    title: "6. Sharing of Information",
    icon: UserCheck,
    content: (
      <>
        We do not sell your personal information. We may share information only
        where reasonably necessary for operating the platform, including:
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Infrastructure providers:</strong> Database hosting,
            application hosting, and cloud storage services.
          </li>
          <li>
            <strong>Voice and AI providers:</strong> Services used to process
            voice interactions and generate AI responses.
          </li>
          <li>
            <strong>Payment providers:</strong> Payment processing when paid
            features are offered.
          </li>
          <li>
            <strong>Legal authorities:</strong> Where disclosure is required by
            applicable law or a valid legal request.
          </li>
        </ul>
        We do not share information with third parties for their independent
        marketing purposes without an appropriate legal basis or consent.
      </>
    ),
  },
  {
    id: "storage",
    title: "7. Data Storage and Security",
    icon: LockKeyhole,
    content: (
      <>
        We use reasonable technical and organizational safeguards to protect
        information against unauthorized access, alteration, disclosure, or
        destruction. These may include authentication controls, access
        restrictions, and secure connections.
        <p className="mt-3">
          MedAssist uses cloud-based infrastructure and database services.
          Information may be processed or stored in locations outside your state
          or country, depending on provider infrastructure and configuration.
        </p>
        No internet-based service can guarantee absolute security.
      </>
    ),
  },
  {
    id: "retention",
    title: "8. Data Retention",
    icon: Database,
    content: (
      <>
        We retain personal information for as long as reasonably necessary to
        provide our services, maintain consultation history, fulfill legitimate
        business purposes, and comply with legal obligations. Retention periods
        may vary depending on the type of information and applicable
        requirements.
      </>
    ),
  },
  {
    id: "rights",
    title: "9. Your Privacy Rights",
    icon: UserCheck,
    content: (
      <>
        Subject to applicable law, you may have the right to:
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Request access to your personal information.</li>
          <li>Request correction of inaccurate information.</li>
          <li>
            Request deletion of personal information where legally permitted.
          </li>
          <li>Withdraw consent where processing is based on consent.</li>
          <li>
            Raise concerns or complaints about how your information is handled.
          </li>
        </ul>
        To submit a privacy request, contact us using the details below.
      </>
    ),
  },
  {
    id: "cookies",
    title: "10. Cookies and Authentication",
    icon: Cookie,
    content: (
      <>
        MedAssist may use cookies or similar technologies to support
        authentication, maintain user sessions, and improve platform
        functionality. Authentication cookies may be used to keep you securely
        signed in.
        <p className="mt-3">
          Disabling essential cookies may affect certain features of the
          application.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "11. Children's Privacy",
    content: (
      <>
        MedAssist is not intended to be used independently by children without
        appropriate parental or guardian involvement. We do not knowingly
        collect children's personal information in violation of applicable law.
        If you believe a child has provided personal information improperly,
        please contact us.
      </>
    ),
  },
  {
    id: "changes",
    title: "12. Changes to This Privacy Policy",
    content: (
      <>
        We may update this Privacy Policy periodically to reflect changes in our
        services, technology, or legal requirements. Updated versions will be
        published on this page with a revised effective date.
      </>
    ),
  },
  {
    id: "contact",
    title: "13. Contact Us",
    icon: Mail,
    content: (
      <>
        If you have questions, concerns, or requests regarding this Privacy
        Policy or your personal information, please contact our privacy support
        team using the email address below.
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <ShieldCheck size={22} />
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
            Back to Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 to-indigo-800 px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm">
            <LockKeyhole size={16} />
            Your Privacy Matters
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
            Learn how MedAssist collects, uses, stores, and protects your
            personal and consultation information.
          </p>

          <p className="mt-6 text-sm text-blue-200">
            Effective Date: December 18, 2026
          </p>
        </div>
      </section>

      {/* Privacy Notice */}
      <section className="mx-auto -mt-6 max-w-4xl px-5 sm:px-8">
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 shrink-0 text-blue-600" size={22} />
            <div>
              <h2 className="font-semibold text-blue-900">
                Your Information, Your Trust
              </h2>
              <p className="mt-1 text-sm leading-6 text-blue-800">
                Your health-related information deserves special care. We aim to
                handle your information responsibly and use it only for
                legitimate purposes connected with our services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <div className="mb-10 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 font-semibold text-slate-900">
            Table of Contents
          </h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-sm text-blue-700 transition hover:text-blue-900 hover:underline"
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
                className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="mb-4 flex items-center gap-3">
                  {Icon && (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Icon size={20} />
                    </div>
                  )}

                  <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                    {section.title}
                  </h2>
                </div>

                <div className="text-sm leading-7 text-slate-600 sm:text-base">
                  {section.content}
                </div>
              </article>
            );
          })}
        </div>

        {/* Contact Card */}
        <div className="mt-10 rounded-xl bg-blue-50 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Mail className="text-blue-600" size={24} />
            <h2 className="text-xl font-bold text-slate-900">
              Privacy Questions?
            </h2>
          </div>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Contact us if you want to access, correct, or request deletion of
            your personal information.
          </p>

          <a
            href="mailto:privacy@medassist.com"
            className="mt-4 inline-block font-semibold text-blue-700 hover:underline"
          >
            privacy@medassist.com
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} MedAssist. All rights reserved.</p>

          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-blue-600">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="font-medium text-blue-600">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
