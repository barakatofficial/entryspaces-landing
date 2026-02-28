import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Refyne - Tuition Centre Management Software | Manage, Track & Engage",
    template: "%s | Refyne",
  },
  description:
    "Tuition management software built for tuition centres, learning centres, and academies. Manage students, track attendance, engage parents, and streamline your tuition centre operations — all in one platform.",
  keywords: [
    "tuition centre management",
    "tuition centre software",
    "tuition management software",
    "tuition centre app",
    "tuition centre attendance",
    "student management software",
    "attendance tracking software",
    "parent portal",
    "tuition centre CRM",
    "academy management software",
    "refyne",
    "tutoring software",
    "supplementary education software",
    "learning centre management",
    "tuition centre UK",
  ],
  authors: [{ name: "Refyne" }],
  creator: "Refyne",
  publisher: "Refyne",
  metadataBase: new URL("https://refyne.so"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://refyne.so",
    siteName: "Refyne",
    title: "Refyne - Tuition Centre Management Software",
    description:
      "Tuition management software built for tuition centres and academies. Manage students, track attendance, engage parents, and streamline your tuition centre operations.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Refyne - Tuition Centre Management Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Refyne - Tuition Centre Management Software",
    description:
      "Tuition management software built for tuition centres and academies. Manage students, track attendance, engage parents, and streamline your tuition centre operations.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: [
      { url: "/favicon.png" },
    ],
  },
  manifest: "/manifest.json",
  other: {
    "theme-color": "#522F80",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Refyne",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${hostGrotesk.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
