"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { Container } from "@/components/ui/container";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Gallery", href: "/inspirations" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sand/80 bg-ivory/90 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between gap-4">
        <BrandLogo size="md" />

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate transition-colors hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze rounded-md px-1 py-0.5"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/login"
            className={buttonClasses({ variant: "ghost", size: "sm" })}
          >
            Log In
          </Link>
          <Link
            href="/register"
            className={buttonClasses({ variant: "primary", size: "sm" })}
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sand text-obsidian hover:bg-stone lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <div
        id="mobile-nav-drawer"
        className={cn(
          "border-t border-sand bg-ivory lg:hidden transition-all duration-200",
          mobileOpen ? "block" : "hidden"
        )}
      >
        <Container className="flex flex-col gap-2 py-5">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-obsidian hover:bg-stone transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-2.5 border-t border-sand pt-4">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className={buttonClasses({ variant: "outline", size: "md", className: "w-full" })}
            >
              Log In
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className={buttonClasses({ variant: "primary", size: "md", className: "w-full" })}
            >
              Get Started
            </Link>
          </div>
        </Container>
      </div>
    </header>
  );
}
