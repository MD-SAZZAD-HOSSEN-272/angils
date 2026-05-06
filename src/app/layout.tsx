import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://angils.example"),
  title: {
    default: "Angils — Cosmetics & Skincare",
    template: "%s · Angils",
  },
  description:
    "Angils is a modern cosmetics store for skincare, makeup, and beauty essentials.",
  applicationName: "Angils",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Angils — Cosmetics & Skincare",
    description:
      "Shop skincare, makeup, and beauty essentials. Premium formulas, clean design, fast checkout.",
    type: "website",
    siteName: "Angils",
  },
  twitter: {
    card: "summary_large_image",
    title: "Angils — Cosmetics & Skincare",
    description:
      "Shop skincare, makeup, and beauty essentials. Premium formulas, clean design, fast checkout.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>
          <Suspense fallback={<div className="h-16 border-b bg-background" />}>
            <SiteHeader />
          </Suspense>
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
