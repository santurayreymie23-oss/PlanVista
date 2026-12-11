"use client";

import * as React from "react";
import {
  Camera,
  Eye,
  Palette,
  SlidersHorizontal,
  Sparkles,
  Check,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const PLATFORM_FEATURES = [
  {
    id: "upload",
    label: "Venue Photo Upload",
    icon: Camera,
    status: "Available in Workspace",
    headline: "Start with real photos of your actual event venue.",
    description:
      "Upload reference photos of your reception hall, garden, ballroom, or home patio so every design decision stays grounded in the real space.",
    highlights: [
      "Store venue photos securely inside your event project",
      "Keep indoor, ceremony, and reception angles organized",
      "Share clear visual context with planners or family",
    ],
  },
  {
    id: "preview",
    label: "Venue Preview",
    icon: Eye,
    status: "Web Workspace + MirrorAR Concept",
    headline: "Review room proportions and focal points before setup day.",
    description:
      "Inspect your venue alongside theme notes and reference imagery to evaluate sightlines, guest seating capacity, and stage placement.",
    highlights: [
      "Compare multiple venue options side by side",
      "Document ceiling height, lighting, and entry points",
      "Prepare venue context for upcoming MirrorAR overlays",
    ],
  },
  {
    id: "materials",
    label: "Material Selection",
    icon: Palette,
    status: "Available in Workspace",
    headline: "Curate furniture, florals, linens, and lighting palettes.",
    description:
      "Select and organize cohesive materials—from oak cross-back chairs and silk runners to floral palettes and warm amber lighting tones.",
    highlights: [
      "Coordinate color palettes with venue architecture",
      "Record furniture, floral, and lighting notes in one place",
      "Eliminate mismatched rental or decor selections",
    ],
  },
  {
    id: "layout",
    label: "Layout Customization",
    icon: SlidersHorizontal,
    status: "Planning Tools + Concept",
    headline: "Tailor table arrangements and decor zones to your guest count.",
    description:
      "Plan how banquet tables, cocktail lounges, ceremony arches, and photo backdrops fit comfortably without crowding guest walkways.",
    highlights: [
      "Customize notes for ceremony, dining, and lounge zones",
      "Align planners and clients on seating and flow",
      "Minimize last-minute floorplan revisions",
    ],
  },
  {
    id: "visualization",
    label: "Event Visualization",
    icon: Sparkles,
    status: "MirrorAR Proposed Concept",
    headline: "Bring the complete event setup together before the big day.",
    description:
      "With MirrorAR’s proposed smartphone AR experience, visualize furniture, flowers, decorations, and lighting layered over your real venue.",
    highlights: [
      "Designed to remove guesswork for planners and hosts",
      "Helps avoid unnecessary decor and rental expenses",
      "Reduces misunderstandings prior to event day",
    ],
  },
];

export function FeaturesSection() {
  const [activeId, setActiveId] = React.useState(PLATFORM_FEATURES[0].id);
  const active =
    PLATFORM_FEATURES.find((f) => f.id === activeId) ?? PLATFORM_FEATURES[0];

  return (
    <section
      id="features"
      className="py-20 sm:py-24 bg-stone/35 border-b border-sand/70"
    >
      <Container>
        <SectionHeader
          eyebrow="Platform Features"
          title="Everything You Need to Plan & Visualize Your Setup"
          description="From uploading venue photos and selecting materials to customizing layouts and previewing your event vision."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div
            role="tablist"
            aria-label="PlanVista Platform Features"
            className="flex flex-col gap-2.5 lg:col-span-5"
          >
            {PLATFORM_FEATURES.map((feat) => {
              const Icon = feat.icon;
              const isSelected = feat.id === activeId;
              return (
                <button
                  key={feat.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveId(feat.id)}
                  className={cn(
                    "flex items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze",
                    isSelected
                      ? "border-obsidian bg-alabaster shadow-sm"
                      : "border-sand bg-ivory hover:bg-stone/60"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                      isSelected
                        ? "bg-obsidian text-ivory"
                        : "bg-stone text-obsidian"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-serif text-xl font-semibold text-obsidian">
                      {feat.label}
                    </span>
                    <span className="block text-xs text-slate truncate">
                      {feat.status}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="lg:col-span-7 rounded-3xl border border-sand bg-alabaster p-8 sm:p-10 shadow-[0_10px_30px_rgba(20,20,20,0.04)]"
          >
            <Badge variant="accent">{active.status}</Badge>

            <h3 className="mt-5 font-serif text-3xl font-semibold text-obsidian">
              {active.headline}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate">
              {active.description}
            </p>

            <ul className="mt-7 space-y-3 border-t border-sand pt-6">
              {active.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-obsidian"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bronze/15 text-bronze-dark">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
