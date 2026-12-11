import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { SettingsForm } from "@/components/dashboard/settings-form";

export default async function SettingsPage() {
  const supabaseReady = isSupabaseConfigured();
  let fullName = "";
  let role: "planner" | "individual" = "planner";
  let companyName = "";

  if (supabaseReady) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, role, company_name")
        .eq("id", user.id)
        .single();

      fullName =
        profile?.full_name ||
        (user.user_metadata?.full_name as string | undefined) ||
        "";
      role =
        profile?.role === "individual" || profile?.role === "planner"
          ? profile.role
          : "planner";
      companyName = profile?.company_name || "";
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze-dark">
          Workspace
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
          Account Settings
        </h1>
        <p className="mt-1 text-sm text-slate">
          Manage your profile details and planning role.
        </p>
      </div>

      <SettingsForm
        supabaseReady={supabaseReady}
        initialFullName={fullName}
        initialRole={role}
        initialCompanyName={companyName}
      />
    </div>
  );
}
