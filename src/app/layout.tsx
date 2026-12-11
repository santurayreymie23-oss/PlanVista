import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PlanVista — See Your Event Before It Happens",
    template: "%s | PlanVista",
  },
  description:
    "Bring your event ideas to life. Visualize venue layouts, customize decorations, and plan your ideal event setup before the actual day.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-ivory text-obsidian selection:bg-bronze/20 selection:text-obsidian">
        {children}
      </body>
    </html>
  );
}
