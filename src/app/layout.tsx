import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Bodoni_Moda, Great_Vibes, Nunito } from "next/font/google";

import { event } from "@/config/event";
import { siteUrl } from "@/lib/site";

import "./globals.css";

const display = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const sans = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const description = `Saturday, ${event.when.date} at ${event.when.time} in Evansville. Christmas jammies, permanent jewelry, dinner, drinks, and Dirty Santa.`;

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: event.title,
  description,
  applicationName: event.title,
  robots: { index: false, follow: false },
  openGraph: {
    title: event.title,
    description: `${event.poster.kicker} ${event.poster.script}. ${event.poster.tagline}`,
    type: "website",
    locale: "en_US",
    siteName: event.title,
  },
  twitter: {
    card: "summary_large_image",
    title: event.title,
    description: `${event.poster.shortDate} · ${event.poster.shortTime}. ${event.poster.tagline}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf6ee",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${script.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
