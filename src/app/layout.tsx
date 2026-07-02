import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "GuardianOS",
    template: "%s | GuardianOS",
  },
  description:
    "GuardianOS routes community reports, service requests, and emergency questions to the right department and tracks each request until it is resolved.",
  applicationName: "GuardianOS",
  keywords: [
    "community operations",
    "municipal AI",
    "complaint tracking",
    "campus service desk",
    "department routing",
  ],
  openGraph: {
    title: "GuardianOS",
    description:
      "AI-powered community operations for reporting issues, routing requests, and tracking resolution.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GuardianOS",
    description:
      "AI-powered community operations for reporting issues, routing requests, and tracking resolution.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
