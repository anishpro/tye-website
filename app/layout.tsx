import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://gettye.com"),
  title: "Tye — The Family OS | Everything your family needs, all tied together",
  description:
    "Meet Tye, the Family Operating System. Bring family calendars, tasks, chores, shared groceries, school schedules, and AI-powered planning together in one connected space.",
  openGraph: {
    title: "Tye — The Family OS",
    description: "Less chaos. More family. One connected space for everything your family needs.",
    type: "website",
    images: [{ url: "/images/video-poster.webp", width: 1100, height: 618, alt: "Tye — The Family OS" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${newsreader.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
