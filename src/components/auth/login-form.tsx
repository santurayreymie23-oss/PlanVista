"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { loginSchema, type LoginValues } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LoginForm({
  supabaseReady,
  redirectTo = "/dashboard",
}: {
  supabaseReady: boolean;
  redirectTo?: string;
}) {
  const router = useRouter();
  const [values, setValues] = React.useState<LoginValues>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = React.useState<Partial<Record<keyof LoginValues, string[]>>>({});
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const parsed = loginSchema.safeParse(values);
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
      const { error } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });

      if (error) {
        setServerError(error.message);
        return;
      }

      router.push(redirectTo);
      router.refresh();
    } catch {
      setServerError("Unable to sign in right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor="login-email"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
        >
          Email Address
        </label>
        <Input
          id="login-email"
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
          htmlFor="login-password"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
        >
          Password
        </label>
        <Input
          id="login-password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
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
            Signing In...
          </>
        ) : (
          "Sign In to Dashboard"
        )}
      </Button>

      <p className="text-center text-xs text-slate pt-2">
        New to PlanVista?{" "}
        <Link href="/register" className="font-semibold text-obsidian underline underline-offset-4 hover:text-bronze-dark">
          Create an account
        </Link>
      </p>
    </form>
  );
}
