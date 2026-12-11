"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FolderKanban,
  PlusCircle,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const APP_NAV = [
  { label: "Event Projects", href: "/dashboard", icon: FolderKanban },
  { label: "New Event Setup", href: "/dashboard/projects/new", icon: PlusCircle },
  { label: "Account Settings", href: "/dashboard/settings", icon: Settings },
];

export function AppShell({
  userEmail,
  userName,
  supabaseReady,
  children,
}: {
  userEmail?: string;
  userName?: string;
  supabaseReady: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  async function handleSignOut() {
    if (supabaseReady) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    router.push("/login");
    router.refresh();
  }

  const navContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="px-2 py-1">
          <BrandLogo href="/dashboard" size="sm" />
        </div>

        <nav aria-label="Dashboard Navigation" className="mt-8 flex flex-col gap-1.5">
          {APP_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard" || pathname.startsWith("/dashboard/projects/") && pathname !== "/dashboard/projects/new"
                : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze",
                  active
                    ? "bg-obsidian text-ivory"
                    : "text-slate hover:bg-stone hover:text-obsidian"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-sand pt-4">
        <div className="px-2">
          <p className="truncate text-xs font-semibold text-obsidian">
            {userName || "PlanVista Member"}
          </p>
          <p className="truncate text-xs text-slate">
            {userEmail || "Not signed in"}
          </p>
        </div>

        <Link
          href="/"
          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate hover:bg-stone hover:text-obsidian transition-colors"
        >
          <span>Public Website</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>

        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate hover:bg-stone hover:text-obsidian transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-ivory">
      <aside className="hidden w-64 shrink-0 border-r border-sand bg-alabaster p-5 lg:block">
        {navContent}
      </aside>

      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-sand bg-alabaster px-4 lg:hidden">
          <BrandLogo href="/dashboard" size="sm" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close workspace menu" : "Open workspace menu"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-sand text-obsidian"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </header>

        {mobileOpen ? (
          <div className="border-b border-sand bg-alabaster p-4 lg:hidden">
            {navContent}
          </div>
        ) : null}

        <main className="flex-1 p-5 sm:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
