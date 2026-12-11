"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { registerSchema, type RegisterValues } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function RegisterForm({
  supabaseReady,
  initialTheme,
}: {
  supabaseReady: boolean;
  initialTheme?: string;
}) {
  const router = useRouter();
  const [values, setValues] = React.useState<RegisterValues>({
    fullName: "",
    email: "",
    password: "",
    role: "planner",
    companyName: "",
  });
  const [errors, setErrors] = React.useState<Partial<Record<keyof RegisterValues, string[]>>>({});
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [needsEmailConfirmation, setNeedsEmailConfirmation] = React.useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const parsed = registerSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    if (!supabaseReady) {
      setServerError(
        "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          data: {
            full_name: parsed.data.fullName,
            role: parsed.data.role,
            company_name: parsed.data.companyName ?? "",
          },
        },
      });

      if (error) {
        setServerError(error.message);
        return;
      }

      if (data.session) {
        const nextUrl = initialTheme
          ? `/dashboard/projects/new?theme=${encodeURIComponent(initialTheme)}`
          : "/dashboard";
        router.push(nextUrl);
        router.refresh();
      } else {
        setNeedsEmailConfirmation(true);
      }
    } catch {
      setServerError("Unable to create account right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (needsEmailConfirmation) {
    return (
      <div role="status" className="text-center py-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-bronze/15 text-bronze-dark">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-serif text-2xl font-semibold text-obsidian">
          Check Your Email
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate">
          We sent a confirmation link to <strong className="text-obsidian">{values.email}</strong>.
          Confirm your email address to sign in to your PlanVista workspace.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-block text-xs font-semibold text-obsidian underline underline-offset-4 hover:text-bronze-dark"
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian">
          Account Type
        </span>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { value: "planner", label: "Event Planner" },
            { value: "individual", label: "Personal Host" },
          ].map((opt) => {
            const active = values.role === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  setValues((p) => ({
                    ...p,
                    role: opt.value as RegisterValues["role"],
                  }))
                }
                aria-pressed={active}
                className={cn(
                  "rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze",
                  active
                    ? "border-obsidian bg-obsidian text-ivory"
                    : "border-sand bg-ivory text-slate hover:text-obsidian"
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor="register-name"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
        >
          Full Name
        </label>
        <Input
          id="register-name"
          type="text"
          autoComplete="name"
          placeholder="Jordan Santos"
          value={values.fullName}
          onChange={(e) => {
            setValues((p) => ({ ...p, fullName: e.target.value }));
            setErrors((p) => ({ ...p, fullName: undefined }));
          }}
          hasError={Boolean(errors.fullName)}
        />
        {errors.fullName?.[0] ? (
          <p className="mt-1 text-xs text-red-600">{errors.fullName[0]}</p>
        ) : null}
      </div>

      {values.role === "planner" ? (
        <div>
          <label
            htmlFor="register-company"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Studio / Company Name (Optional)
          </label>
          <Input
            id="register-company"
            type="text"
            placeholder="Atelier Events Studio"
            value={values.companyName ?? ""}
            onChange={(e) =>
              setValues((p) => ({ ...p, companyName: e.target.value }))
            }
          />
        </div>
      ) : null}

      <div>
        <label
          htmlFor="register-email"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
        >
          Email Address
        </label>
        <Input
          id="register-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={(e) => {
            setValues((p) => ({ ...p, email: e.target.value }));
            setErrors((p) => ({ ...p, email: undefined }));
          }}
          hasError={Boolean(errors.email)}
        />
        {errors.email?.[0] ? (
          <p className="mt-1 text-xs text-red-600">{errors.email[0]}</p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="register-password"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
        >
          Password
        </label>
        <Input
          id="register-password"
          type="password"
          autoComplete="new-password"
          placeholder="Minimum 8 characters"
          value={values.password}
          onChange={(e) => {
            setValues((p) => ({ ...p, password: e.target.value }));
            setErrors((p) => ({ ...p, password: undefined }));
          }}
          hasError={Boolean(errors.password)}
        />
        {errors.password?.[0] ? (
          <p className="mt-1 text-xs text-red-600">{errors.password[0]}</p>
        ) : null}
      </div>

      {serverError ? (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700 border border-red-200">
          {serverError}
        </p>
      ) : null}

      <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Creating Account...
          </>
        ) : (
          "Create PlanVista Account"
        )}
      </Button>

      <p className="text-center text-xs text-slate pt-2">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-obsidian underline underline-offset-4 hover:text-bronze-dark">
          Sign in
        </Link>
      </p>
    </form>
  );
}
