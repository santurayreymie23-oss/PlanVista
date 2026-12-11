"use client";

import * as React from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SettingsForm({
  supabaseReady,
  initialFullName,
  initialRole,
  initialCompanyName,
}: {
  supabaseReady: boolean;
  initialFullName: string;
  initialRole: "planner" | "individual";
  initialCompanyName: string;
}) {
  const [fullName, setFullName] = React.useState(initialFullName);
  const [role, setRole] = React.useState<"planner" | "individual">(initialRole);
  const [companyName, setCompanyName] = React.useState(initialCompanyName);
  const [saving, setSaving] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSaved(false);

    if (!supabaseReady) {
      setError("Connect Supabase in .env.local to update your profile.");
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { error: upsertError } = await supabase.from("profiles").upsert({
        id: user.id,
        full_name: fullName.trim(),
        role,
        company_name: companyName.trim(),
      });

      if (upsertError) {
        setError(upsertError.message);
        return;
      }

      setSaved(true);
    } catch {
      setError("Unable to save settings right now.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-sand bg-alabaster p-6 sm:p-8"
    >
      <div>
        <label
          htmlFor="settings-name"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
        >
          Full Name
        </label>
        <Input
          id="settings-name"
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="settings-role"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
        >
          Account Type
        </label>
        <select
          id="settings-role"
          value={role}
          onChange={(e) =>
            setRole(e.target.value as "planner" | "individual")
          }
          className="flex h-11 w-full rounded-xl border border-sand bg-alabaster px-3.5 text-sm text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/60"
        >
          <option value="planner">Professional Event Planner</option>
          <option value="individual">Personal Event Host</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="settings-company"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
        >
          Studio / Company Name
        </label>
        <Input
          id="settings-company"
          type="text"
          placeholder="Optional"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />
      </div>

      {error ? (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      ) : null}

      {saved ? (
        <p role="status" className="inline-flex items-center gap-1.5 text-xs font-medium text-bronze-dark">
          <CheckCircle2 className="h-4 w-4" />
          Profile settings saved.
        </p>
      ) : null}

      <div>
        <Button type="submit" variant="primary" size="md" disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            "Save Changes"
          )}
        </Button>
      </div>
    </form>
  );
}
