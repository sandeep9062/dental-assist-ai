"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import {
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell } from "@/components/auth/AuthShell";
import { cn } from "@/lib/utils";

const signUpSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .refine((v) => isValidPhoneNumber(v), {
      message: "Please enter a valid phone number",
    }),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
  role: z.enum(["user", "clinic_staff"]),
});

type SignUpValues = z.infer<typeof signUpSchema>;

const iconClass =
  "pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary";
const inputError = "border-destructive focus-visible:ring-destructive";

export default function SignUpPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { fullName: "", email: "", phone: "", password: "", role: "user" },
  });

  const role = watch("role", "user");

  const onSubmit = async (data: SignUpValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: data.fullName,
          email: data.email,
          phone: data.phone,
          password: data.password,
          role: data.role,
        }),
        credentials: "include",
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        setServerError(result.error || "Could not create your account");
        toast.error(result.error || "Could not create your account");
        return;
      }

      toast.success("Account created successfully");
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      console.error("Sign up error:", err);
      setServerError("Something went wrong. Please try again.");
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <AuthShell
      title="Create your account"
      description="Enter your details to get started in under a minute."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {serverError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
          >
            <AlertCircle
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            <span>{serverError}</span>
          </div>
        )}

        {/* Full name */}
        <div className="space-y-2">
          <Label htmlFor="fullName">Full name</Label>
          <div className="group relative">
            <User className={iconClass} aria-hidden="true" />
            <Input
              id="fullName"
              type="text"
              placeholder="Jane Doe"
              autoComplete="name"
              autoFocus
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className={cn("h-11 pl-10", errors.fullName && inputError)}
              {...register("fullName")}
            />
          </div>
          {errors.fullName && (
            <p id="fullName-error" className="text-sm text-destructive">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <div className="group relative">
            <Mail className={iconClass} aria-hidden="true" />
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={cn("h-11 pl-10", errors.email && inputError)}
              {...register("email")}
            />
          </div>
          {errors.email && (
            <p id="email-error" className="text-sm text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label htmlFor="phone">Phone </Label>
          <Controller
            name="phone"
            control={control}
            render={({ field: { onChange, value } }) => (
              <PhoneInput
                international
                defaultCountry="IN"
                value={value || ""}
                onChange={onChange}
                placeholder="+91 98765 43210"
                className={cn(
                  "h-11 w-full flex items-center gap-2 rounded-lg border border-input bg-background shadow-sm transition-colors focus-within:border-ring focus-within:ring-1 focus-within:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
                  errors.phone &&
                    "border-destructive focus-visible:ring-destructive",
                  "[&_.PhoneInputInput]:min-w-0 [&_.PhoneInputInput]:flex-1 [&_.PhoneInputInput]:bg-transparent [&_.PhoneInputInput]:text-sm [&_.PhoneInputInput]:outline-none [&_.PhoneInputInput]:h-full [&_.PhoneInputCountry]:text-muted-foreground",
                )}
                numberInputProps={{
                  id: "phone",
                  type: "tel",
                  autoComplete: "tel",
                  "aria-invalid": !!errors.phone,
                  "aria-describedby": errors.phone ? "phone-error" : undefined,
                  className:
                    "min-w-0 flex-1 bg-transparent text-sm outline-none h-full",
                }}
              />
            )}
          />
          {errors.phone && (
            <p id="phone-error" className="text-sm text-destructive">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Role */}
        <div className="space-y-2">
          <Label htmlFor="role">Account role</Label>
          <p className="text-sm text-muted-foreground">Who are you signing up as?</p>
          <div
            role="radiogroup"
            aria-labelledby="role"
            className="grid grid-cols-2 gap-2"
          >
            {[
              { value: "user", label: "User", hint: "Patient account" },
              {
                value: "clinic_staff",
                label: "Clinic Staff",
                hint: "Works at a clinic",
              },
            ].map((option) => (
              <label
                key={option.value}
                htmlFor={`role-${option.value}`}
                className={cn(
                  "flex flex-col items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm transition-all cursor-pointer",
                  role === option.value
                    ? "border-primary bg-primary/50 text-primary shadow-sm"
                    : "border-input bg-background text-muted-foreground hover:border-input/50",
                )}
              >
                <input
                  id={`role-${option.value}`}
                  type="radio"
                  value={option.value}
                  {...register("role")}
                  className="sr-only"
                  aria-label={option.label}
                />
                <div className="text-center leading-tight">
                  <span className="font-medium">{option.label}</span>
                  <span className="text-xs opacity-70">{option.hint}</span>
                </div>
              </label>
            ))}
          </div>
          {errors.role && (
            <p id="role-error" className="text-sm text-destructive">
              {errors.role.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="group relative">
            <Lock className={iconClass} aria-hidden="true" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="At least 6 characters"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              className={cn("h-11 pr-11 pl-10", errors.password && inputError)}
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p id="password-error" className="text-sm text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          size="lg"
          className="h-11 w-full text-base transition-all duration-300 hover:-translate-y-0.5"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Creating account...
            </>
          ) : (
            "Create account"
          )}
        </Button>
      </form>
    </AuthShell>
  );
}
