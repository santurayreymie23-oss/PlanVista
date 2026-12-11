"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Upload } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

const EVENT_TYPES = [
  "Wedding",
  "Corporate Event",
  "Birthday / Milestone",
  "Intimate Gathering",
  "Other",
];

export function NewProjectForm({
  supabaseReady,
  initialTheme = "",
}: {
  supabaseReady: boolean;
  initialTheme?: string;
}) {
  const router = useRouter();
  const [title, setTitle] = React.useState("");
  const [eventType, setEventType] = React.useState("Wedding");
  const [eventDate, setEventDate] = React.useState("");
  const [venueName, setVenueName] = React.useState("");
  const [theme, setTheme] = React.useState(initialTheme);
  const [furnitureNotes, setFurnitureNotes] = React.useState("");
  const [floralNotes, setFloralNotes] = React.useState("");
  const [lightingNotes, setLightingNotes] = React.useState("");
  const [venueFile, setVenueFile] = React.useState<File | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (title.trim().length < 2) {
      setError("Please enter an event project title.");
      return;
    }

    if (!supabaseReady) {
      setError(
        "Supabase is not configured yet. Add your credentials to .env.local to save projects."
      );
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      let venueImagePath: string | null = null;
      if (venueFile) {
        const ext = venueFile.name.split(".").pop() || "jpg";
        const path = `${user.id}/${crypto.randomUUID()}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("venue-uploads")
          .upload(path, venueFile, { upsert: false });

        if (uploadError) {
          setError(`Venue photo upload failed: ${uploadError.message}`);
          return;
        }
        venueImagePath = path;
      }

      const { data, error: insertError } = await supabase
        .from("event_projects")
        .insert({
          user_id: user.id,
          title: title.trim(),
          event_type: eventType,
          event_date: eventDate || null,
          venue_name: venueName.trim(),
          theme: theme.trim(),
          furniture_notes: furnitureNotes.trim(),
          floral_notes: floralNotes.trim(),
          lighting_notes: lightingNotes.trim(),
          venue_image_path: venueImagePath,
          status: "Planning",
        })
        .select("id")
        .single();

      if (insertError) {
        setError(insertError.message);
        return;
      }

      router.push(`/dashboard/projects/${data.id}`);
      router.refresh();
    } catch {
      setError("Unable to create event project right now.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-sand bg-alabaster p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="project-title"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Project Title *
          </label>
          <Input
            id="project-title"
            type="text"
            placeholder="e.g., Conservatory Autumn Wedding"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label
            htmlFor="project-type"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Event Type
          </label>
          <select
            id="project-type"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="flex h-11 w-full rounded-xl border border-sand bg-alabaster px-3.5 text-sm text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/60"
          >
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="project-date"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Target Event Date
          </label>
          <Input
            id="project-date"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="project-venue"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Venue Name
          </label>
          <Input
            id="project-venue"
            type="text"
            placeholder="e.g., Glasshouse Pavilion"
            value={venueName}
            onChange={(e) => setVenueName(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="project-theme"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Event Theme / Direction
          </label>
          <Input
            id="project-theme"
            type="text"
            placeholder="e.g., Ivory Conservatory Reception"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-4 border-t border-sand pt-6">
        <h2 className="font-serif text-xl font-semibold text-obsidian">
          Setup Elements
        </h2>

        <div>
          <label
            htmlFor="project-furniture"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Furniture &amp; Layout Notes
          </label>
          <Textarea
            id="project-furniture"
            placeholder="Banquet tables, seating count, ceremony arch placement..."
            value={furnitureNotes}
            onChange={(e) => setFurnitureNotes(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="project-florals"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Flowers &amp; Decor Notes
          </label>
          <Textarea
            id="project-florals"
            placeholder="Centerpiece height, floral palette, table linens..."
            value={floralNotes}
            onChange={(e) => setFloralNotes(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="project-lighting"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Lighting &amp; Ambiance Notes
          </label>
          <Textarea
            id="project-lighting"
            placeholder="Warm string lights, candles, uplighting zones..."
            value={lightingNotes}
            onChange={(e) => setLightingNotes(e.target.value)}
          />
        </div>
      </div>

      <div className="border-t border-sand pt-6">
        <label
          htmlFor="venue-photo"
          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-obsidian"
        >
          Venue Reference Photo (Optional)
        </label>
        <label
          htmlFor="venue-photo"
          className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border border-dashed border-sand bg-ivory/70 px-4 py-6 text-sm text-slate hover:bg-stone/50 transition-colors"
        >
          <Upload className="h-4 w-4 text-bronze-dark" />
          <span>
            {venueFile ? venueFile.name : "Select a photo of your venue space (JPG, PNG, WebP)"}
          </span>
          <input
            id="venue-photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(e) => setVenueFile(e.target.files?.[0] ?? null)}
          />
        </label>
      </div>

      {error ? (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          {error}
        </p>
      ) : null}

      <div className="flex items-center justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/dashboard")}
        >
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="lg" disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving Project...
            </>
          ) : (
            "Save Event Setup"
          )}
        </Button>
      </div>
    </form>
  );
}
