import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://entryspaces.com";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  applicationName: "Entryspaces",
  title: {
    default: "Entryspaces | Career Planning & Job Application Workspace",
    template: "%s | Entryspaces",
  },
  description:
    "Build one truthful career profile, follow a practical career plan, and create role-specific CVs, cover letters and job applications with Entryspaces.",
  keywords: [
    "career planning workspace UK",
    "job application workspace",
    "career profile builder",
    "role specific career plan",
    "truthful CV and cover letter",
    "career report and protocol",
    "application quality review",
    "job application tracker UK",
    "interview preparation",
    "Entryspaces",
  ],
  authors: [{ name: "Entryspaces" }],
  creator: "Entryspaces",
  publisher: "Entryspaces",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Entryspaces",
    title: "Entryspaces | Plan Your Career. Build Stronger Applications.",
    description:
      "Turn your real experience into one career profile, a practical plan and role-specific applications.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Entryspaces",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Entryspaces | Career Planning & Job Application Workspace",
    description:
      "Build one truthful career profile, follow a practical plan and create stronger role-specific applications.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [
      { url: "/favicons/favicon.ico", type: "image/x-icon" },
      { url: "/favicons/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicons/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicons/android-chrome-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicons/android-chrome-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/favicons/apple-touch-icon.png" }],
  },
  manifest: "/favicons/site.webmanifest",
  other: {
    "theme-color": "#010102",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Entryspaces",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
