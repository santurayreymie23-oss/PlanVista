"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

export function DeleteProjectButton({
  projectId,
  venueImagePath,
}: {
  projectId: string;
  venueImagePath: string | null;
}) {
  const router = useRouter();
  const [deleting, setDeleting] = React.useState(false);

  async function handleDelete() {
    if (!confirm("Delete this event setup project? This cannot be undone.")) {
      return;
    }

    setDeleting(true);
    try {
      const supabase = createClient();
      if (venueImagePath) {
        await supabase.storage.from("venue-uploads").remove([venueImagePath]);
      }
      await supabase.from("event_projects").delete().eq("id", projectId);
      router.push("/dashboard");
      router.refresh();
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleDelete}
      disabled={deleting}
      className="text-red-700 border-red-200 hover:bg-red-50"
    >
      {deleting ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Trash2 className="h-3.5 w-3.5" />
      )}
      Delete Project
    </Button>
  );
}
