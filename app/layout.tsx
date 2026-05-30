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
    "TuitionSpace is a full operations platform for tuition centres and independent tutors. Manage students, track attendance, collect payments, and communicate with parents — all in one place.",
  keywords: [
    "tuition centre management software",
    "tuition centre software",
    "tuition management platform",
    "attendance tracking software",
    "student management system",
    "tutor management software",
    "parent communication portal",
    "tuition centre invoicing",
    "tuitionspace",
    "UK tuition centre",
    "independent tutor software",
    "learning centre management",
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
    title: "TuitionSpace — Tuition Centre Management Software",
    description:
      "A full operations platform for tuition centres and independent tutors. Attendance, payments, parent communication, and analytics — all in one place.",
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
    title: "TuitionSpace — Tuition Centre Management Software",
    description:
      "A full operations platform for tuition centres and independent tutors. Attendance, payments, parent communication, and analytics — all in one place.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/favicon.png" }],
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
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
