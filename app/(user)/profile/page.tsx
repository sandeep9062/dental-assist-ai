"use client";

import { useCallback, useContext, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Camera,
  Check,
  ChevronRight,
  Clock,
  CreditCard,
  Fingerprint,
  Loader2,
  Mail,
  Pencil,
  Phone,
  RefreshCw,
  Settings,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import AppHeader from "@/app/(routes)/dashboard/_components/AppHeader";
import { UserDetailContext } from "@/context/UserDetailContext";

interface User {
  id?: number;
  name?: string;
  email?: string;
  phone?: string;
  image?: string | null;
  credits?: number;
}

const QUICK_LINKS = [
  {
    title: "Consultation history",
    description: "Revisit your previous consultations",
    icon: Clock,
    href: "/history",
  },
  {
    title: "Account settings",
    description: "Manage your account preferences",
    icon: Settings,
    href: "/dashboard/settings",
  },
  {
    title: "Privacy and security",
    description: "See how your information is protected",
    icon: ShieldCheck,
    href: "/security",
  },
];

// Shared styles, same as the rest of the app
const card =
  "rounded-2xl border border-neutral-200 bg-white/60 shadow-sm backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60";
const inputBase =
  "w-full rounded-xl border border-neutral-300 bg-white/60 px-3.5 py-2.5 text-sm text-slate-700 shadow-sm outline-none transition placeholder:text-neutral-400 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500 dark:border-neutral-700 dark:bg-neutral-900/60 dark:text-slate-200 dark:disabled:bg-neutral-900";

export default function UserProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Edit mode
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [nameDraft, setNameDraft] = useState("");
  const [phoneDraft, setPhoneDraft] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState("");

  const { setUserDetail } = useContext(UserDetailContext);

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/users/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Unable to load your profile.");
      }

      const data = await response.json();
      setUser(data.user ?? data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading your profile.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const startEditing = () => {
    setNameDraft(user?.name ?? "");
    setPhoneDraft(user?.phone || undefined);
    setFormError("");
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
    setFormError("");
  };

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const name = nameDraft.trim();
    if (!name) {
      setFormError("Please enter your full name.");
      return;
    }
    if (phoneDraft && !isValidPhoneNumber(phoneDraft)) {
      setFormError("Please enter a valid phone number.");
      return;
    }

    setSaving(true);
    setFormError("");
    try {
      // Assumes your API accepts PATCH on /api/users/me. Adjust if needed.
      const response = await fetch("/api/users/me", {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone: phoneDraft ?? "" }),
      });

      if (!response.ok) throw new Error("Save failed");

      setUser({ ...user, name, phone: phoneDraft ?? "" });
      setEditing(false);
      toast.success("Profile updated");
    } catch (err) {
      console.error("Profile save error:", err);
      setFormError("We could not save your changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const uploadImage = async (file: File) => {
    if (!user || !user.id) return;

    setUploadingImage(true);
    setFormError("");

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/users/me/image", {
        method: "PATCH",
        credentials: "include",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to upload profile image.");
      }

      setUser((prev) => (prev ? { ...prev, image: data.imageUrl } : prev));
      // Sync the new image into the global user detail so the navbar
      // profile menu avatar updates without a page refresh.
      setUserDetail?.((prev: any) =>
        prev ? { ...prev, image: data.imageUrl } : prev,
      );
      toast.success("Profile image updated");
    } catch (err) {
      console.error("Profile image upload error:", err);
      const message =
        err instanceof Error ? err.message : "Unable to upload profile image.";
      setFormError(message);
      toast.error(message);
    } finally {
      setUploadingImage(false);
    }
  };

  const initials = (user?.name || "User")
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // Profile completeness, based on real fields only
  const completeness = user
    ? Math.round(
        ([user.name, user.email, user.phone].filter(Boolean).length / 3) * 100,
      )
    : 0;

  const details = [
    { label: "Full name", value: user?.name, icon: UserRound },
    { label: "Email address", value: user?.email, icon: Mail },
    { label: "Phone number", value: user?.phone, icon: Phone },
  ];

  return (
    <div className="relative min-h-screen">
      <AppHeader />

      {/* Soft glow behind the top of the page */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-16 -z-10 h-56 w-[min(90vw,48rem)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
      />

      <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6 md:py-12">
        {/* Page title */}
        <div className="mb-8 space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-700 md:text-3xl dark:text-slate-300">
            My profile
          </h1>
          <p className="text-sm text-neutral-600 md:text-base dark:text-neutral-400">
            Manage your personal information and account.
          </p>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div
            className="grid gap-6 lg:grid-cols-[320px_1fr]"
            aria-busy="true"
            aria-label="Loading your profile"
          >
            <div className={`${card} h-96 animate-pulse`} />
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className={`${card} h-28 animate-pulse`} />
                <div className={`${card} h-28 animate-pulse`} />
              </div>
              <div className={`${card} h-72 animate-pulse`} />
            </div>
          </div>
        )}

        {/* Error */}
        {!loading && (error || !user) && (
          <div
            role="alert"
            className="mx-auto mt-6 flex max-w-md flex-col items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center dark:border-red-900/50 dark:bg-red-950/30"
          >
            <AlertCircle className="size-8 text-red-500" aria-hidden />
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200">
              Unable to load profile
            </h2>
            <p className="text-sm text-red-700 dark:text-red-300">
              {error || "User information could not be found."}
            </p>
            <Button
              variant="outline"
              onClick={fetchProfile}
              className="mt-2 gap-2"
            >
              <RefreshCw className="size-4" aria-hidden />
              Try again
            </Button>
          </div>
        )}

        {/* Profile */}
        {!loading && !error && user && (
          <div className="grid items-start gap-6 lg:grid-cols-[320px_1fr]">
            {/* Left: identity card */}
            <aside
              aria-label="Account summary"
              className={`${card} relative overflow-hidden p-6 text-center lg:sticky lg:top-24`}
            >
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 mx-auto h-px w-32 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-0 h-32 w-56 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
              />

              {/* Profile image avatar (falls back to initials) */}
              <div className="relative mx-auto">
                {user.image ? (
                  <img
                    src={user.image}
                    alt="Profile photo"
                    className="size-24 rounded-full object-cover shadow-md ring-4 ring-white dark:ring-neutral-950"
                  />
                ) : (
                  <div
                    aria-hidden
                    className="flex size-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-3xl font-bold text-white shadow-md ring-4 ring-white dark:ring-neutral-950"
                  >
                    {initials}
                  </div>
                )}

                {/* Change photo button */}
                <label
                  htmlFor="profile-image-input"
                  className={`absolute bottom-0 right-0 flex items-center justify-center size-7 rounded-full ${
                    user.image
                      ? "bg-white ring-2 ring-white shadow-sm"
                      : "bg-blue-600 text-white"
                  } transition hover:scale-105`}
                  aria-label={user.image ? "Change profile photo" : "Upload profile photo"}
                >
                  <input
                    id="profile-image-input"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    hidden
                    onChange={(e) => {
                      const selectedFile = e.target.files?.[0];
                      if (selectedFile) uploadImage(selectedFile);
                    }}
                  />
                  {uploadingImage ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                  ) : (
                    <Camera className="size-3.5" aria-hidden />
                  )}
                </label>
              </div>

              <h2 className="relative mt-4 text-lg font-bold tracking-tight text-slate-700 dark:text-slate-200">
                {user.name || "PearlDesk user"}
              </h2>
              <p className="relative mt-0.5 break-all text-sm text-neutral-600 dark:text-neutral-400">
                {user.email}
              </p>

              <p className="relative mt-3 inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                <ShieldCheck className="size-3.5" aria-hidden />
                Registered user
              </p>

              {/* Profile completeness */}
              <div className="relative mt-6 border-t border-neutral-200 pt-5 text-left dark:border-neutral-800">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    Profile completeness
                  </span>
                  <span className="tabular-nums text-neutral-500">
                    {completeness}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={completeness}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Profile completeness"
                  className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-500"
                    style={{ width: `${completeness}%` }}
                  />
                </div>
                {completeness < 100 && (
                  <p className="mt-2 text-xs text-neutral-500">
                    Add your phone number so we can send appointment reminders.
                  </p>
                )}
              </div>

              {user.id !== undefined && (
                <p className="relative mt-5 flex items-center justify-center gap-1.5 text-xs text-neutral-500">
                  <Fingerprint className="size-3.5" aria-hidden />
                  Account ID: {user.id}
                </p>
              )}
            </aside>

            {/* Right: content */}
            <div className="min-w-0 space-y-6">
              {/* Stat */}
              <ul className="grid gap-4 sm:grid-cols-2">
                <li className={`${card} flex items-start justify-between p-5`}>
                  <div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      Available credits
                    </p>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-700 dark:text-slate-100">
                      {user.credits ?? 0}
                    </p>
                    <p className="mt-2 text-xs text-neutral-500">
                      Used for AI consultations
                    </p>
                  </div>
                  <span className="flex size-10 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                    <CreditCard className="size-5" aria-hidden />
                  </span>
                </li>

                <li className={`${card} p-5`}>
                  <Link
                    href="/pricing"
                    className="group flex h-full items-start justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Need more?
                      </p>
                      <p className="mt-2 text-lg font-semibold tracking-tight text-slate-700 dark:text-slate-100">
                        View plans
                      </p>
                      <p className="mt-2 text-xs text-neutral-500">
                        Compare Free, Plus and Clinic
                      </p>
                    </div>
                    <ChevronRight
                      className="size-5 text-neutral-400 transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                </li>
              </ul>

              {/* Personal information */}
              <section
                aria-labelledby="personal-title"
                className={`${card} p-6 sm:p-8`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2
                      id="personal-title"
                      className="text-lg font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Personal information
                    </h2>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                      {editing
                        ? "Update your details, then save."
                        : "Your registered account details"}
                    </p>
                  </div>
                  {!editing && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={startEditing}
                      className="gap-2"
                    >
                      <Pencil className="size-3.5" aria-hidden />
                      Edit
                    </Button>
                  )}
                </div>

                {!editing ? (
                  <dl className="mt-6 divide-y divide-neutral-200 dark:divide-neutral-800">
                    {details.map(({ label, value, icon: Icon }) => (
                      <div
                        key={label}
                        className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                          <Icon className="size-[18px]" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <dt className="text-xs text-neutral-500">{label}</dt>
                          <dd className="mt-0.5 break-all text-sm font-medium text-slate-700 dark:text-slate-200">
                            {value || (
                              <span className="font-normal text-neutral-400">
                                Not provided
                              </span>
                            )}
                          </dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <form
                    onSubmit={saveProfile}
                    className="mt-6 space-y-5"
                    noValidate
                  >
                    <div className="space-y-1.5">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Full name
                      </label>
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={nameDraft}
                        onChange={(e) => setNameDraft(e.target.value)}
                        disabled={saving}
                        className={inputBase}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Email address
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={user.email ?? ""}
                        disabled
                        className={inputBase}
                      />
                      <p className="text-xs text-neutral-500">
                        Your email is linked to your sign-in and cannot be
                        changed here.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="phone"
                        className="text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Phone number{" "}
                        <span className="font-normal text-neutral-500">
                          (optional)
                        </span>
                      </label>
                      <PhoneInput
                        international
                        defaultCountry="IN"
                        value={phoneDraft}
                        onChange={setPhoneDraft}
                        disabled={saving}
                        numberInputProps={{ id: "phone" }}
                        className="flex items-center gap-2 rounded-xl border border-neutral-300 bg-white/60 px-3.5 py-2.5 shadow-sm transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/30 dark:border-neutral-700 dark:bg-neutral-900/60 [&_.PhoneInputInput]:min-w-0 [&_.PhoneInputInput]:flex-1 [&_.PhoneInputInput]:bg-transparent [&_.PhoneInputInput]:text-sm [&_.PhoneInputInput]:text-slate-700 [&_.PhoneInputInput]:outline-none dark:[&_.PhoneInputInput]:text-slate-200"
                      />
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
                      >
                        <AlertCircle
                          className="mt-0.5 size-4 shrink-0"
                          aria-hidden
                        />
                        {formError}
                      </p>
                    )}

                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={cancelEditing}
                        disabled={saving}
                        className="gap-2"
                      >
                        <X className="size-4" aria-hidden />
                        Cancel
                      </Button>
                      <Button type="submit" disabled={saving} className="gap-2">
                        {saving ? (
                          <>
                            <Loader2
                              className="size-4 animate-spin"
                              aria-hidden
                            />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Check className="size-4" aria-hidden />
                            Save changes
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                )}
              </section>

              {/* Account management */}
              <section
                aria-labelledby="manage-title"
                className={`${card} p-6 sm:p-8`}
              >
                <h2
                  id="manage-title"
                  className="text-lg font-semibold text-slate-700 dark:text-slate-200"
                >
                  Account management
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  Quick links for your account
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-1">
                  {QUICK_LINKS.map(
                    ({ title, description, icon: Icon, href }) => (
                      <li key={title}>
                        <Link
                          href={href}
                          className="group flex items-center gap-3 rounded-xl border border-neutral-200 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-neutral-800"
                        >
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                            <Icon className="size-5" aria-hidden />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                              {title}
                            </span>
                            <span className="mt-0.5 block text-xs text-neutral-500">
                              {description}
                            </span>
                          </span>
                          <ChevronRight
                            className="size-4 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-0.5"
                            aria-hidden
                          />
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </section>

              {/* Privacy notice */}
              <section
                aria-label="Privacy notice"
                className="flex items-start gap-4 rounded-2xl border border-blue-500/30 bg-blue-500/5 p-5 sm:p-6"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                  <ShieldCheck className="size-5" aria-hidden />
                </span>
                <div>
                  <h2 className="font-semibold text-slate-700 dark:text-slate-200">
                    Your privacy matters
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    Keep your account credentials secure. Read how your personal
                    and consultation information is handled.
                  </p>
                  <Link
                    href="/security"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Security and privacy
                    <ChevronRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
