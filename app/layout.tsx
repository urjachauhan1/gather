import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

// Editorial display serif. Variable font, plus the optical-size, "soft", and
// "wonky" axes so large headlines get rounder, quirkier letterforms.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});

// Friendly, highly legible sans for UI and body text.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Pages set their own title (e.g. "Dashboard"), which becomes "Dashboard | Gather".
  title: {
    default: "Gather | Less planning. More living.",
    template: "%s | Gather",
  },
  description: "Gather helps friends turn group chat ideas into real experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
