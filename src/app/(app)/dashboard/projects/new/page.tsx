import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { NewProjectForm } from "@/components/dashboard/new-project-form";

export default async function NewProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string }>;
}) {
  const { theme } = await searchParams;
  const supabaseReady = isSupabaseConfigured();

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate hover:text-obsidian"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Event Projects
      </Link>

      <div className="mt-4 mb-8">
        <h1 className="font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
          New Event Setup
        </h1>
        <p className="mt-1 text-sm text-slate">
          Capture your venue context and outline furniture, florals, and lighting before event day.
        </p>
      </div>

      <NewProjectForm supabaseReady={supabaseReady} initialTheme={theme ?? ""} />
    </div>
  );
}
