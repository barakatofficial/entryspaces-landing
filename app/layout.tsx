import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "TuitionSpace — Tuition Centre Management Software",
    template: "%s | TuitionSpace",
  },
  description:
    "Manage students, attendance, payments, teachers, and parent communication from one platform. TuitionSpace is built for UK tuition centres. 14-day free trial, no card needed.",
  keywords: [
    "tuition centre management software",
    "tuition centre software UK",
    "tuition centre admin software",
    "tuition management system",
    "student management software tuition",
    "tuition centre attendance tracking",
    "tuition invoicing software",
    "parent portal tuition centre",
    "tuition centre platform UK",
    "tuition register software",
    "tutor management software",
    "learning centre management software",
    "tuition centre CRM",
    "TuitionSpace",
  ],
  authors: [{ name: "TuitionSpace" }],
  creator: "TuitionSpace",
  publisher: "TuitionSpace",
  metadataBase: new URL("https://tuitionspace.co"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://tuitionspace.co",
    siteName: "TuitionSpace",
    title: "TuitionSpace — Your Entire Tuition Centre, Managed in One Place",
    description:
      "Students, attendance, payments, teachers, and parents — all in one platform built for UK tuition centres. Replace spreadsheets and WhatsApp with something that actually works.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TuitionSpace — Tuition Centre Management Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TuitionSpace — Your Entire Tuition Centre, Managed in One Place",
    description:
      "Students, attendance, payments, teachers, and parents — all in one platform built for UK tuition centres. Replace spreadsheets and WhatsApp with something that actually works.",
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
    "apple-mobile-web-app-title": "TuitionSpace",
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
