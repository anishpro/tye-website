import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tye — Everything your family needs, all tied together",
  description: "Meet Tye, your AI-powered family organizer. Bring schedules, tasks, groceries, school events, and family plans together in one intelligent space.",
  openGraph: {
    title: "Tye — Tie everything together",
    description: "A more thoughtful way to bring family life together.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
