import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-ivory px-4 py-8 sm:px-6">
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <BrandLogo size="sm" />
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze rounded"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Website
        </Link>
      </div>

      <main className="mx-auto my-8 w-full max-w-md">{children}</main>

      <footer className="mx-auto w-full max-w-md text-center text-xs text-slate">
        &copy; {new Date().getFullYear()} PlanVista &middot;{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-obsidian">
          Privacy
        </Link>{" "}
        &middot;{" "}
        <Link href="/terms" className="underline underline-offset-2 hover:text-obsidian">
          Terms
        </Link>
      </footer>
    </div>
  );
}
