"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { Button } from "@/components/ui/button";

const inputBase =
  "w-full rounded-xl border border-neutral-300 bg-white/60 px-3.5 py-2.5 text-sm text-slate-700 shadow-sm outline-none transition placeholder:text-neutral-400 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/30 disabled:opacity-60 dark:border-neutral-700 dark:bg-neutral-900/60 dark:text-slate-200";

const DENTIST_OPTIONS = ["1", "2 to 3", "4 to 6", "7 or more"];

const labelCls = "text-sm font-medium text-slate-700 dark:text-slate-300";

const ClinicEnrollForm = () => {
  const [clinicName, setClinicName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState<string | undefined>(undefined);
  const [city, setCity] = useState("");
  const [dentists, setDentists] = useState("");
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot, real people leave it empty

  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!clinicName.trim() || !contactName.trim() || !city.trim()) {
      setError("Please fill in your clinic name, your name and your city.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!phone || !isValidPhoneNumber(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!dentists) {
      setError("Please tell us how many dentists work at your clinic.");
      return;
    }
    if (!agree) {
      setError("Please agree to be contacted so we can reach you.");
      return;
    }

    setSubmitting(true);
    try {
      // Needs an API route that saves this to your database (see notes).
      const res = await fetch("/api/clinic-enrollment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinicName: clinicName.trim(),
          contactName: contactName.trim(),
          email: email.trim(),
          phone,
          city: city.trim(),
          dentists,
          message: message.trim(),
          website,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setDone(true);
    } catch (err) {
      console.error("Clinic enrollment error:", err);
      setError(
        "We could not send your application. Please try again in a moment.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-2xl border border-blue-500/30 bg-blue-500/5 px-6 py-12 text-center"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
          <CheckCircle2 className="size-6" aria-hidden />
        </span>
        <h3 className="text-xl font-bold tracking-tight text-slate-700 dark:text-slate-200">
          Thank you, we have your application
        </h3>
        <p className="max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Our team will contact you at {email} or on your phone number to
          arrange a short call and set up your pilot.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="clinicName" className={labelCls}>
            Clinic name
          </label>
          <input
            id="clinicName"
            type="text"
            autoComplete="organization"
            value={clinicName}
            onChange={(e) => setClinicName(e.target.value)}
            disabled={submitting}
            className={inputBase}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contactName" className={labelCls}>
            Your name
          </label>
          <input
            id="contactName"
            type="text"
            autoComplete="name"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            disabled={submitting}
            className={inputBase}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="email" className={labelCls}>
            Work email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitting}
            className={inputBase}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="phone" className={labelCls}>
            Phone number
          </label>
          <PhoneInput
            international
            defaultCountry="IN"
            value={phone}
            onChange={setPhone}
            disabled={submitting}
            numberInputProps={{ id: "phone" }}
            className="flex items-center gap-2 rounded-xl border border-neutral-300 bg-white/60 px-3.5 py-2.5 shadow-sm transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/30 dark:border-neutral-700 dark:bg-neutral-900/60 [&_.PhoneInputInput]:min-w-0 [&_.PhoneInputInput]:flex-1 [&_.PhoneInputInput]:bg-transparent [&_.PhoneInputInput]:text-sm [&_.PhoneInputInput]:text-slate-700 [&_.PhoneInputInput]:outline-none dark:[&_.PhoneInputInput]:text-slate-200"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="city" className={labelCls}>
            City
          </label>
          <input
            id="city"
            type="text"
            autoComplete="address-level2"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            disabled={submitting}
            className={inputBase}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="dentists" className={labelCls}>
            Dentists at your clinic
          </label>
          <select
            id="dentists"
            value={dentists}
            onChange={(e) => setDentists(e.target.value)}
            disabled={submitting}
            className={inputBase}
          >
            <option value="">Select</option>
            {DENTIST_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className={labelCls}>
          Anything we should know?{" "}
          <span className="font-normal text-neutral-500">(optional)</span>
        </label>
        <textarea
          id="message"
          rows={3}
          maxLength={500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={submitting}
          placeholder="For example: how patients book with you today, or what you would like to improve."
          className={`${inputBase} resize-none`}
        />
      </div>

      {/* Honeypot: hidden from people, bots tend to fill it */}
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-400">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          disabled={submitting}
          className="mt-0.5 size-4 shrink-0 accent-blue-500"
        />
        <span>
          I agree to be contacted by PearlDesk about this application. Please
          do not enter patient information in this form.
        </span>
      </label>

      {error && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        className="w-full gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2"
      >
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Sending...
          </>
        ) : (
          <>
            Apply for a pilot
            <Send className="size-4" aria-hidden />
          </>
        )}
      </Button>
    </form>
  );
};

export default ClinicEnrollForm;
