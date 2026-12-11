"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ArrowRight, Armchair, Flower2, Lightbulb, Sparkles } from "lucide-react";
import {
  EVENT_INSPIRATIONS,
  INSPIRATION_CATEGORIES,
  type EventInspiration,
  type InspirationCategory,
} from "@/lib/data/inspirations";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function InspirationsGallery({
  initialHighlight,
}: {
  initialHighlight?: string;
}) {
  const [selectedCategory, setSelectedCategory] =
    React.useState<InspirationCategory>("All");
  const [activeItem, setActiveItem] = React.useState<EventInspiration | null>(
    () =>
      initialHighlight
        ? EVENT_INSPIRATIONS.find((i) => i.id === initialHighlight) ?? null
        : null
  );

  React.useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeItem]);

  const filtered =
    selectedCategory === "All"
      ? EVENT_INSPIRATIONS
      : EVENT_INSPIRATIONS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <div
        role="group"
        aria-label="Filter inspirations by category"
        className="flex flex-wrap items-center justify-center gap-2.5"
      >
        {INSPIRATION_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isActive}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze",
                isActive
                  ? "bg-obsidian text-ivory"
                  : "border border-sand bg-alabaster text-slate hover:bg-stone hover:text-obsidian"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-sand bg-alabaster transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => setActiveItem(item)}
              className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze cursor-pointer flex-1 flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone">
                <Image
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="default">{item.category}</Badge>
                  <div className="flex items-center gap-1" aria-label="Color palette">
                    {item.palette.map((hex) => (
                      <span
                        key={hex}
                        className="h-3.5 w-3.5 rounded-full border border-sand"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-obsidian">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-bronze-dark">
                  {item.venueType}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate flex-1">
                  {item.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-obsidian group-hover:text-bronze-dark">
                  Inspect Setup Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          </article>
        ))}
      </div>

      {activeItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspiration-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-sand bg-ivory p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close setup details"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-sand bg-alabaster text-obsidian hover:bg-stone cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-stone">
              <Image
                src={activeItem.imageUrl}
                alt={activeItem.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Badge variant="accent">{activeItem.category}</Badge>
                <span className="text-xs font-medium text-slate">
                  {activeItem.venueType}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {activeItem.palette.map((hex) => (
                  <span
                    key={hex}
                    className="h-4 w-4 rounded-full border border-sand"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
            </div>

            <h3
              id="inspiration-modal-title"
              className="mt-4 font-serif text-3xl font-semibold text-obsidian"
            >
              {activeItem.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate">
              {activeItem.summary}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-sand bg-alabaster p-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bronze-dark">
                  <Armchair className="h-4 w-4" /> Furniture
                </p>
                <p className="mt-1.5 text-sm text-obsidian">
                  {activeItem.elements.furniture}
                </p>
              </div>
              <div className="rounded-2xl border border-sand bg-alabaster p-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bronze-dark">
                  <Flower2 className="h-4 w-4" /> Florals
                </p>
                <p className="mt-1.5 text-sm text-obsidian">
                  {activeItem.elements.florals}
                </p>
              </div>
              <div className="rounded-2xl border border-sand bg-alabaster p-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bronze-dark">
                  <Lightbulb className="h-4 w-4" /> Lighting
                </p>
                <p className="mt-1.5 text-sm text-obsidian">
                  {activeItem.elements.lighting}
                </p>
              </div>
              <div className="rounded-2xl border border-sand bg-alabaster p-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bronze-dark">
                  <Sparkles className="h-4 w-4" /> Decor &amp; Details
                </p>
                <p className="mt-1.5 text-sm text-obsidian">
                  {activeItem.elements.decor}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-sand pt-5">
              <span className="text-xs text-slate">
                Ideal for: <strong className="text-obsidian">{activeItem.audience}</strong>
              </span>
              <Link
                href={`/register?theme=${encodeURIComponent(activeItem.title)}`}
                className={buttonClasses({ variant: "primary", size: "md" })}
              >
                Use This Direction
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
