import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Project Delta — A structured admissions system",
  description:
    "An 8-session program for ambitious students preparing for top universities. Academic strategy, extracurriculars, positioning, and execution.",
  openGraph: {
    title: "Project Delta",
    description:
      "A structured system for ambitious students preparing for top universities.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans bg-ink text-fg min-h-screen">{children}</body>
    </html>
  );
}
