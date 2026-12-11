import Link from "next/link";
import { Calendar, MapPin, PlusCircle, Sparkles } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

interface EventProject {
  id: string;
  title: string;
  event_type: string;
  event_date: string | null;
  venue_name: string | null;
  theme: string | null;
  status: string;
}

export default async function DashboardPage() {
  const supabaseReady = isSupabaseConfigured();
  let projects: EventProject[] = [];

  if (supabaseReady) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("event_projects")
      .select("id, title, event_type, event_date, venue_name, theme, status")
      .order("created_at", { ascending: false });

    projects = (data as EventProject[]) ?? [];
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze-dark">
            Workspace
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
            Event Setup Projects
          </h1>
          <p className="mt-1 text-sm text-slate">
            Organize venue photos, themes, furniture, florals, and lighting for your upcoming events.
          </p>
        </div>

        <Link
          href="/dashboard/projects/new"
          className={buttonClasses({ variant: "primary", size: "md", className: "shrink-0" })}
        >
          <PlusCircle className="h-4 w-4" />
          New Event Setup
        </Link>
      </div>

      {projects.length === 0 ? (
        <Card className="mt-10 border-dashed text-center py-12 px-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-stone text-bronze-dark">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-serif text-2xl font-semibold text-obsidian">
            No Event Projects Yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate">
            Create your first event setup to record venue details, upload reference
            photos, and structure your furniture, floral, and lighting direction.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/dashboard/projects/new"
              className={buttonClasses({ variant: "primary", size: "md" })}
            >
              Create First Event Setup
            </Link>
            <Link
              href="/inspirations"
              className={buttonClasses({ variant: "outline", size: "md" })}
            >
              Browse Inspirations
            </Link>
          </div>
        </Card>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/dashboard/projects/${project.id}`}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze rounded-2xl"
            >
              <Card className="h-full transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="default">{project.event_type}</Badge>
                    <Badge variant="accent">{project.status}</Badge>
                  </div>
                  <CardTitle className="mt-3">{project.title}</CardTitle>
                  {project.theme ? (
                    <CardDescription>Theme: {project.theme}</CardDescription>
                  ) : null}
                </CardHeader>
                <CardContent className="flex flex-wrap items-center gap-4 text-xs text-slate">
                  {project.venue_name ? (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-bronze-dark" />
                      {project.venue_name}
                    </span>
                  ) : null}
                  {project.event_date ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-bronze-dark" />
                      {project.event_date}
                    </span>
                  ) : null}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
