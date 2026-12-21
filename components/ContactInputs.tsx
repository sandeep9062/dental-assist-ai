// components/ContactInputs.tsx
"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isValidPhone } from "@/lib/vapi-booking-tools";

type Props = {
  initial?: { phone: string; locality: string } | null;
  onSubmit: (phone: string, locality: string) => void;
  onClose: () => void;
};

export function ContactInputs({ initial, onSubmit, onClose }: Props) {
  const [phone, setPhone] = useState(initial?.phone ?? "");
  const [locality, setLocality] = useState(initial?.locality ?? "");
  const [tried, setTried] = useState(false);

  const phoneError = tried && !isValidPhone(phone);
  const localityError = tried && locality.trim().length < 2;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!isValidPhone(phone) || locality.trim().length < 2) return;
    onSubmit(phone, locality);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-2xl border border-blue-500/30 bg-blue-500/5 p-4 pt-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close details form"
        className="absolute right-3 top-3 rounded-full p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800"
      >
        <X className="size-4" aria-hidden />
      </button>

      <div className="mb-4 text-center">
        <h2 className="text-lg font-bold tracking-tight text-slate-700 dark:text-slate-200">
          Type your details
        </h2>
        <p className="text-sm text-neutral-500">
          Easier than saying them out loud? Fill these in and the dentist will
          continue.
        </p>
      </div>

      <div className="mx-auto grid max-w-md gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-phone"
            className="text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Phone number
          </label>
          <Input
            id="contact-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="e.g. 98765 43210"
            maxLength={18}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={phoneError}
            aria-describedby={phoneError ? "contact-phone-error" : undefined}
          />
          {phoneError && (
            <p id="contact-phone-error" className="text-xs text-red-500">
              Enter a valid phone number with 10 to 13 digits.
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-locality"
            className="text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Locality
          </label>
          <Input
            id="contact-locality"
            type="text"
            autoComplete="address-level2"
            placeholder="Area or city"
            maxLength={80}
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            aria-invalid={localityError}
            aria-describedby={
              localityError ? "contact-locality-error" : undefined
            }
          />
          {localityError && (
            <p id="contact-locality-error" className="text-xs text-red-500">
              Please enter your area or city.
            </p>
          )}
        </div>

        <Button type="submit" size="lg" className="w-full">
          Share with the dentist
        </Button>
      </div>
    </form>
  );
}
