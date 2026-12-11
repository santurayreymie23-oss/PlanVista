import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Armchair,
  Calendar,
  Flower2,
  Lightbulb,
  MapPin,
  Smartphone,
} from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DeleteProjectButton } from "@/components/dashboard/delete-project-button";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!isSupabaseConfigured()) {
    notFound();
  }

  const supabase = await createClient();
  const { data: project } = await supabase
    .from("event_projects")
    .select("*")
    .eq("id", id)
    .single();

  if (!project) {
    notFound();
  }

  let signedImageUrl: string | null = null;
  if (project.venue_image_path) {
    const { data: signed } = await supabase.storage
      .from("venue-uploads")
      .createSignedUrl(project.venue_image_path, 3600);
    signedImageUrl = signed?.signedUrl ?? null;
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate hover:text-obsidian"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Event Projects
        </Link>

        <DeleteProjectButton
          projectId={project.id}
          venueImagePath={project.venue_image_path}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <Badge variant="default">{project.event_type}</Badge>
        <Badge variant="accent">{project.status}</Badge>
      </div>

      <h1 className="mt-3 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
        {project.title}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-5 text-sm text-slate">
        {project.venue_name ? (
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-bronze-dark" />
            {project.venue_name}
          </span>
        ) : null}
        {project.event_date ? (
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-bronze-dark" />
            {project.event_date}
          </span>
        ) : null}
        {project.theme ? (
          <span>
            Theme: <strong className="text-obsidian">{project.theme}</strong>
          </span>
        ) : null}
      </div>

      {signedImageUrl ? (
        <div className="mt-8 overflow-hidden rounded-3xl border border-sand bg-alabaster p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={signedImageUrl}
            alt={`Venue reference for ${project.title}`}
            className="max-h-[420px] w-full rounded-2xl object-cover"
          />
        </div>
      ) : null}

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Armchair className="h-4 w-4 text-bronze-dark" />
              Furniture &amp; Layout
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate">
            {project.furniture_notes || "No furniture notes recorded yet."}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Flower2 className="h-4 w-4 text-bronze-dark" />
              Flowers &amp; Decor
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate">
            {project.floral_notes || "No floral notes recorded yet."}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Lightbulb className="h-4 w-4 text-bronze-dark" />
              Lighting &amp; Ambiance
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate">
            {project.lighting_notes || "No lighting notes recorded yet."}
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 rounded-2xl border border-sand bg-stone/50 p-5 flex items-start gap-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-obsidian text-ivory">
          <Smartphone className="h-4 w-4" />
        </span>
        <div className="text-xs leading-relaxed text-slate">
          <p className="font-semibold text-obsidian">
            MirrorAR Mobile Visualization (Upcoming)
          </p>
          <p className="mt-1">
            Your venue reference and setup notes are structured for future
            MirrorAR smartphone overlays, enabling live furniture, floral, and
            lighting previews directly in your venue.
          </p>
        </div>
      </div>
    </div>
  );
}
