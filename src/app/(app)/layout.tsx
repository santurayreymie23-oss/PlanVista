import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { AppShell } from "@/components/dashboard/app-shell";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabaseReady = isSupabaseConfigured();
  let userEmail: string | undefined;
  let userName: string | undefined;

  if (supabaseReady) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      redirect("/login");
    }

    userEmail = user.email;
    userName =
      (user.user_metadata?.full_name as string | undefined) || undefined;
  }

  return (
    <AppShell
      userEmail={userEmail}
      userName={userName}
      supabaseReady={supabaseReady}
    >
      {!supabaseReady ? (
        <div className="mb-6 rounded-2xl border border-bronze/40 bg-bronze/10 p-4 text-xs leading-relaxed text-obsidian">
          <strong className="font-semibold">Supabase Setup Needed:</strong> Add{" "}
          <code className="rounded bg-ivory px-1.5 py-0.5">
            NEXT_PUBLIC_SUPABASE_URL
          </code>{" "}
          and{" "}
          <code className="rounded bg-ivory px-1.5 py-0.5">
            NEXT_PUBLIC_SUPABASE_ANON_KEY
          </code>{" "}
          to <code className="rounded bg-ivory px-1.5 py-0.5">.env.local</code>{" "}
          and run <code className="rounded bg-ivory px-1.5 py-0.5">supabase/schema.sql</code>{" "}
          to enable live authentication, database storage, and venue uploads.
        </div>
      ) : null}
      {children}
    </AppShell>
  );
}
