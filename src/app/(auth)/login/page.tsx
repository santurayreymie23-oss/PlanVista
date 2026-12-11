import type { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log In",
  description: "Sign in to your PlanVista event visualization workspace.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const { redirect } = await searchParams;
  const supabaseReady = isSupabaseConfigured();

  return (
    <div className="rounded-3xl border border-sand bg-alabaster p-7 sm:p-8 shadow-[0_10px_35px_rgba(20,20,20,0.04)]">
      <div className="mb-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze-dark">
          PlanVista Workspace
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-obsidian">
          Welcome Back
        </h1>
        <p className="mt-1.5 text-sm text-slate">
          Sign in to access your event setup projects.
        </p>
      </div>

      <LoginForm
        supabaseReady={supabaseReady}
        redirectTo={redirect?.startsWith("/") ? redirect : "/dashboard"}
      />
    </div>
  );
}
