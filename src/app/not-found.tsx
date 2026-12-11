import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory py-20">
      <Container className="max-w-lg text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-dark">
          404 — Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-obsidian sm:text-5xl">
          This Space Isn’t Set Up Yet
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate sm:text-base">
          The page you are looking for may have moved or does not exist. Return to
          the PlanVista homepage or explore our curated event inspirations.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className={buttonClasses({ variant: "primary", size: "md" })}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/inspirations"
            className={buttonClasses({ variant: "outline", size: "md" })}
          >
            Explore Inspirations
          </Link>
        </div>
      </Container>
    </div>
  );
}
