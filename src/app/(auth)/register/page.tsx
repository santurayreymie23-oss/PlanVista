import type { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Register for your PlanVista event planning and visualization workspace.",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; theme?: string }>;
}) {
  const { plan, theme } = await searchParams;
  const supabaseReady = isSupabaseConfigured();

  return (
    <div className="rounded-3xl border border-sand bg-alabaster p-7 sm:p-8 shadow-[0_10px_35px_rgba(20,20,20,0.04)]">
      <div className="mb-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze-dark">
          Get Started
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-obsidian">
          Create Your Account
        </h1>
        <p className="mt-1.5 text-sm text-slate">
          {plan
            ? `Starting with the ${plan.replace("-", " ")} direction.`
            : "Set up your event planning workspace in under a minute."}
        </p>
      </div>

      <RegisterForm supabaseReady={supabaseReady} initialTheme={theme} />
    </div>
  );
}
