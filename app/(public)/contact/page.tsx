"use client";

import Link from "next/link";
import Image from "next/image";
import { useContext } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  Headset,
  Activity,
  Sparkles,
} from "lucide-react";

import { UserDetailContext } from "@/context/UserDetailContext";
import Navbar from "@/components/Navbar";

export default function ContactPage() {
  const { userDetail, loading, refreshUser, signOut } = useContext(UserDetailContext);

  return (
    <main className="min-h-screen overflow-hidden bg-[#FFFBF7] text-slate-800">
      <Navbar />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#FFF3E8]">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-amber-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm">
              <HeartPulse size={17} />
              PearlDesk Support Center
              <span className="h-2 w-2 rounded-full bg-green-500" />
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              We're here to
              <span className="text-[#F07832]"> care </span>
              and help you.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Your health journey matters to us. Whether you need help with
              consultations, your account, or our AI healthcare platform, we're
              just a message away.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="mailto:support@medassist.com"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F07832] px-6 py-3.5 font-semibold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-[#E86620]"
              >
                <MessageCircle size={19} />
                Contact Support
              </a>

              <Link
                href="/help"
                className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-orange-400 hover:text-[#E86620]"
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
                <Clock size={18} className="text-[#F07832]" />
                Reliable assistance
              </div>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-8 rounded-full bg-orange-200/50 blur-3xl" />

            <div className="relative rounded-[2.5rem] border border-white bg-white/70 p-5 shadow-2xl shadow-orange-100/70 backdrop-blur">
              <div className="relative overflow-hidden rounded-[2rem] bg-[#FFF4E9]">
                <Image
                  src="/email-sent.png"
                  alt="MedAssist customer support"
                  width={800}
                  height={800}
                  priority
                  className="h-auto w-full object-contain"
                />
              </div>

              <div className="absolute -left-5 top-16 flex items-center gap-3 rounded-2xl border border-orange-100 bg-white p-4 shadow-xl">
                <div className="rounded-xl bg-orange-100 p-3 text-[#F07832]">
                  <Headset size={23} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    We're listening
                  </p>
                  <p className="text-xs text-slate-500">Here to help you</p>
                </div>
              </div>

              <div className="absolute -bottom-5 right-5 flex items-center gap-3 rounded-2xl border border-green-100 bg-white p-4 shadow-xl">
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

      {/* Contact Information */}
      <section className="px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#E86620]">
              <Sparkles size={15} />
              Get in touch
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              How can we help you today?
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              Our team is ready to assist you with your questions and make your
              MedAssist experience better.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <ContactCard
              icon={<Mail size={24} />}
              title="Email Support"
              description="Send us your questions anytime."
              value="support@medassist.com"
              href="mailto:support@medassist.com"
            />

            <ContactCard
              icon={<Phone size={24} />}
              title="Phone Support"
              description="Speak directly with our team."
              value="Add your phone number"
              href="tel:+910000000000"
            />

            <ContactCard
              icon={<Clock size={24} />}
              title="Working Hours"
              description="Our regular support availability."
              value="Mon – Fri, 9 AM – 6 PM"
            />

            <ContactCard
              icon={<MapPin size={24} />}
              title="Our Location"
              description="Find our office and team."
              value="Add your office address"
            />
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="px-6 pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#172B45] px-7 py-12 text-white shadow-xl shadow-slate-200 sm:px-12 lg:px-16">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-orange-300">
                <Activity size={19} />
                <span className="text-sm font-bold uppercase tracking-widest">
                  We're always here for you
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Need a little more help?
              </h2>

              <p className="mt-4 leading-7 text-slate-300">
                Explore our Help Center for answers to common questions about
                your account, AI consultations, and MedAssist services.
              </p>
            </div>

            <Link
              href="/help"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#F07832] px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#E86620]"
            >
              Visit Help Center
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* Privacy Note */}
      <section className="px-6 pb-16">
        <div className="mx-auto flex max-w-4xl items-start gap-4 rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
          <div className="rounded-xl bg-orange-100 p-3 text-[#F07832]">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">
              Your privacy and safety come first
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Please do not share passwords, payment details, or sensitive
              medical information through general support channels. For medical
              emergencies, contact your local emergency services immediately
              rather than waiting for a response from MedAssist.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-orange-100 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-sm text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <div className="rounded-lg bg-orange-100 p-2 text-[#F07832]">
              <HeartPulse size={19} />
            </div>
            MedAssist
          </div>

          <p>© {new Date().getFullYear()} MedAssist. All rights reserved.</p>

          <div className="flex gap-6">
            <Link href="/terms" className="transition hover:text-[#F07832]">
              Terms
            </Link>
            <Link href="/privacy" className="transition hover:text-[#F07832]">
              Privacy
            </Link>
            <Link href="/help" className="transition hover:text-[#F07832]">
              Help
            </Link>
          </div>
        </div>
      </footer>
    </main>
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
    <div className="group rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-100/60">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#F07832] transition group-hover:bg-[#F07832] group-hover:text-white">
        {icon}
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>

      <p className="mt-2 min-h-10 text-sm leading-6 text-slate-500">
        {description}
      </p>

      {href ? (
        <a
          href={href}
          className="mt-4 inline-flex items-center gap-2 break-all text-sm font-semibold text-[#E86620] hover:underline"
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
