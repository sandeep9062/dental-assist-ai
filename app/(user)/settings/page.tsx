"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  UserRound,
  Bell,
  ShieldCheck,
  LockKeyhole,
  Eye,
  EyeOff,
  Camera,
  Save,
  Mail,
  Phone,
  Globe,
  Moon,
  Sun,
  Trash2,
  ChevronRight,
  Stethoscope,
  Check,
  AlertTriangle,
} from "lucide-react";

type Tab = "profile" | "preferences" | "notifications" | "security" | "privacy";

export default function UserSettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [preferences, setPreferences] = useState({
    language: "English",
    theme: "Light",
    timezone: "Asia/Kolkata",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    consultation: true,
    updates: false,
    security: true,
  });

  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const tabs = [
    { id: "profile", label: "Profile", icon: UserRound },
    { id: "preferences", label: "Preferences", icon: Globe },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: LockKeyhole },
    { id: "privacy", label: "Privacy", icon: ShieldCheck },
  ] as const;

  const handleSave = () => {
    // Connect this action to your settings API before enabling persistence.
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const Toggle = ({
    enabled,
    onChange,
  }: {
    enabled: boolean;
    onChange: () => void;
  }) => (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onChange}
      className={`relative h-6 w-11 rounded-full transition ${
        enabled ? "bg-blue-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${
          enabled ? "left-6" : "left-1"
        }`}
      />
    </button>
  );

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100"
            >
              <ArrowLeft size={19} />
            </Link>

            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Account Settings
              </h1>
              <p className="text-xs text-slate-500">
                Manage your account and preferences
              </p>
            </div>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Stethoscope size={21} />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* Page Heading */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
          <p className="mt-2 text-sm text-slate-500">
            Customize your MedAssist experience and manage your personal
            information.
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-3">
            <div className="mb-4 border-b border-slate-100 px-3 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                  <UserRound size={23} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    My Account
                  </p>
                  <p className="text-xs text-slate-500">Personal settings</p>
                </div>
              </div>
            </div>

            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                      active
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={19} />
                    {tab.label}
                    {active && <ChevronRight size={16} className="ml-auto" />}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <section className="min-w-0 space-y-6">
            {/* Profile */}
            {activeTab === "profile" && (
              <>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                  <div className="border-b border-slate-100 pb-5">
                    <h3 className="text-lg font-bold text-slate-900">
                      Personal Information
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Update your personal details and contact information.
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                      <UserRound size={36} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">
                        Profile Photo
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Profile photo upload can be enabled through your account
                        API.
                      </p>
                      <button
                        type="button"
                        disabled
                        className="mt-3 inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-400"
                      >
                        <Camera size={15} />
                        Upload Photo
                      </button>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-medium text-slate-700">
                      Full Name
                      <input
                        value={profile.name}
                        onChange={(e) =>
                          setProfile({ ...profile, name: e.target.value })
                        }
                        placeholder="Enter your full name"
                        className={inputClass}
                      />
                    </label>

                    <label className="text-sm font-medium text-slate-700">
                      Email Address
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) =>
                          setProfile({ ...profile, email: e.target.value })
                        }
                        placeholder="Enter your email"
                        className={inputClass}
                      />
                    </label>

                    <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                      Phone Number
                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) =>
                          setProfile({ ...profile, phone: e.target.value })
                        }
                        placeholder="Enter your phone number"
                        className={inputClass}
                      />
                    </label>
                  </div>
                </div>
              </>
            )}

            {/* Preferences */}
            {activeTab === "preferences" && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h3 className="text-lg font-bold text-slate-900">
                  Application Preferences
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Personalize how MedAssist looks and works.
                </p>

                <div className="mt-8 space-y-7">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                      <Globe size={18} className="text-blue-600" />
                      Language
                    </label>
                    <select
                      value={preferences.language}
                      onChange={(e) =>
                        setPreferences({
                          ...preferences,
                          language: e.target.value,
                        })
                      }
                      className={inputClass}
                    >
                      <option>English</option>
                      <option>Hindi</option>
                    </select>
                  </div>

                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                      <Sun size={18} className="text-blue-600" />
                      Appearance
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {["Light", "Dark"].map((theme) => (
                        <button
                          key={theme}
                          onClick={() =>
                            setPreferences({ ...preferences, theme })
                          }
                          className={`flex items-center gap-3 rounded-xl border p-4 text-sm font-medium ${
                            preferences.theme === theme
                              ? "border-blue-500 bg-blue-50 text-blue-700"
                              : "border-slate-200 text-slate-600"
                          }`}
                        >
                          {theme === "Light" ? (
                            <Sun size={19} />
                          ) : (
                            <Moon size={19} />
                          )}
                          {theme} Mode
                          {preferences.theme === theme && (
                            <Check size={17} className="ml-auto" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-800">
                      Time Zone
                    </label>
                    <select
                      value={preferences.timezone}
                      onChange={(e) =>
                        setPreferences({
                          ...preferences,
                          timezone: e.target.value,
                        })
                      }
                      className={inputClass}
                    >
                      <option value="Asia/Kolkata">
                        India Standard Time (IST)
                      </option>
                      <option value="UTC">UTC</option>
                      <option value="America/New_York">Eastern Time</option>
                      <option value="Europe/London">London Time</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications */}
            {activeTab === "notifications" && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h3 className="text-lg font-bold text-slate-900">
                  Notification Settings
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Choose which notifications you want to receive.
                </p>

                <div className="mt-7 divide-y divide-slate-100">
                  {[
                    {
                      key: "email" as const,
                      title: "Email Notifications",
                      description: "Receive important updates through email.",
                    },
                    {
                      key: "consultation" as const,
                      title: "Consultation Updates",
                      description:
                        "Notifications related to your consultation sessions.",
                    },
                    {
                      key: "updates" as const,
                      title: "Product Updates",
                      description:
                        "Receive new feature announcements and platform news.",
                    },
                    {
                      key: "security" as const,
                      title: "Security Alerts",
                      description:
                        "Important account and security notifications.",
                    },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-4 py-5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {item.description}
                        </p>
                      </div>
                      <Toggle
                        enabled={notifications[item.key]}
                        onChange={() => toggleNotification(item.key)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Security */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                  <h3 className="text-lg font-bold text-slate-900">
                    Change Password
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Choose a strong password to protect your account.
                  </p>

                  <div className="mt-7 space-y-5">
                    {[
                      { key: "current" as const, label: "Current Password" },
                      { key: "new" as const, label: "New Password" },
                      {
                        key: "confirm" as const,
                        label: "Confirm New Password",
                      },
                    ].map((item) => (
                      <label
                        key={item.key}
                        className="block text-sm font-medium text-slate-700"
                      >
                        {item.label}
                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            value={password[item.key]}
                            onChange={(e) =>
                              setPassword({
                                ...password,
                                [item.key]: e.target.value,
                              })
                            }
                            placeholder={`Enter ${item.label.toLowerCase()}`}
                            className={inputClass + " pr-12"}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                          >
                            {showPassword ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="text-emerald-600" size={23} />
                    <div>
                      <h3 className="font-bold text-slate-900">
                        Account Security
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        Keep your account credentials private and secure.
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-800">
                    Never share your password or authentication codes with
                    anyone.
                  </p>
                </div>
              </div>
            )}

            {/* Privacy */}
            {activeTab === "privacy" && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                  <h3 className="text-lg font-bold text-slate-900">
                    Privacy & Data
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Understand how your information is handled.
                  </p>

                  <div className="mt-6 space-y-3">
                    <Link
                      href="/privacy"
                      className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-3">
                        <ShieldCheck className="text-blue-600" size={20} />
                        <span className="text-sm font-medium text-slate-800">
                          Privacy Policy
                        </span>
                      </div>
                      <ChevronRight size={18} className="text-slate-400" />
                    </Link>

                    <Link
                      href="/terms"
                      className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-3">
                        <LockKeyhole className="text-blue-600" size={20} />
                        <span className="text-sm font-medium text-slate-800">
                          Terms & Conditions
                        </span>
                      </div>
                      <ChevronRight size={18} className="text-slate-400" />
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-red-200 bg-white p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                      <Trash2 size={21} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">
                        Delete Account
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        You can request deletion of your account and associated
                        personal information, subject to applicable legal
                        retention requirements.
                      </p>
                      <a
                        href="mailto:privacy@medassist.com?subject=Account%20Deletion%20Request"
                        className="mt-4 inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                        Request Account Deletion
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs text-slate-500">
                Changes on this page are currently held in local page state.
              </p>

              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                {saved ? <Check size={17} /> : <Save size={17} />}
                {saved ? "Changes Ready" : "Save Changes"}
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
