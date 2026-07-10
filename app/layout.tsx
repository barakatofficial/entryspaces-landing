import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Entryspaces — Get Hired Without A Perfect CV",
    template: "%s | Entryspaces",
  },
  description:
    "Entryspaces turns real experience, even informal experience, into a strong, honest CV and helps UK job-seekers reach the people who actually hire.",
  keywords: [
    "entry level cv builder UK",
    "cv help no experience UK",
    "ai cv builder UK",
    "job search outreach tool",
    "career changer cv help",
    "retail hospitality care job search",
    "truthful cv builder",
    "ATS friendly CV UK",
    "how to get hired without experience",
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
    title: "Entryspaces — A Standout CV And A Direct Line To The People Who Hire",
    description:
      "Build a truthful, ATS-friendly CV from what you've actually done, then reach nearby employers, hiring managers, recruiters, and referrals directly.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Entryspaces",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Entryspaces — Get Hired Without A Perfect CV",
    description:
      "Turn real experience into a strong CV, then reach the people who hire directly.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }],
    apple: [{ url: "/favicon.ico" }],
  },
  manifest: "/manifest.json",
  other: {
    "theme-color": "#15191E",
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
