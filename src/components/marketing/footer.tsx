import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { Container } from "@/components/ui/container";

const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/#about" },
      { label: "Features", href: "/#features" },
      { label: "How It Works", href: "/#how-it-works" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Gallery", href: "/inspirations" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
      { label: "Workspace", href: "/dashboard" },
    ],
  },
  {
    title: "Legal & Account",
    links: [
      { label: "Create Account", href: "/register" },
      { label: "Log In", href: "/login" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-sand bg-stone/40 text-obsidian">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <BrandLogo size="md" showSubtext />
            <p className="max-w-sm text-sm leading-relaxed text-slate">
              Bring your event ideas to life. Visualize venue layouts, customize
              decorations, and plan your ideal event setup before the actual day.
            </p>

            <div className="mt-1 space-y-2 text-xs text-slate">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-bronze-dark shrink-0" />
                <a
                  href="mailto:planvista.3@gmail.com"
                  className="hover:text-obsidian underline underline-offset-2"
                >
                  planvista.3@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-bronze-dark shrink-0" />
                <a
                  href="tel:09676922285"
                  className="hover:text-obsidian underline underline-offset-2"
                >
                  09676922285
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-bronze-dark shrink-0" />
                <span>Philippines &middot; Event Visualization Platform</span>
              </p>
            </div>

            <div className="mt-2 flex items-center gap-2.5">
              <Link
                href="/contact"
                aria-label="Contact PlanVista regarding Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-sand bg-alabaster text-slate transition-colors hover:border-obsidian hover:text-obsidian"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <a
                href="https://www.facebook.com/profile.php?id=61597399801757"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PlanVista Facebook Page"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-sand bg-alabaster text-slate transition-colors hover:border-obsidian hover:text-obsidian"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                aria-label="Contact PlanVista regarding LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-sand bg-alabaster text-slate transition-colors hover:border-obsidian hover:text-obsidian"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title} className="flex flex-col gap-3">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-obsidian">
                  {group.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate transition-colors hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze rounded"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-sand pt-6 text-xs text-slate sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} PlanVista. All rights reserved.</p>
          <p>Built for professional event planners and milestone hosts.</p>
        </div>
      </Container>
    </footer>
  );
}
