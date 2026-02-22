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
    default: "Refyne - Education Management, Refined",
    template: "%s | Refyne",
  },
  description:
    "The modern education management platform for learning centers, tuition centers, and academies. Manage students, track attendance, engage parents, and streamline operations — all in one platform.",
  keywords: [
    "education management",
    "learning center software",
    "tuition center management",
    "student management",
    "attendance tracking",
    "parent portal",
    "education CRM",
    "academy management",
    "refyne",
    "tutoring software",
    "education platform",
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
    title: "Refyne - Education Management, Refined",
    description:
      "The modern education management platform for learning centers, tuition centers, and academies. Manage students, track attendance, engage parents, and streamline operations.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Refyne - Education Management, Refined",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Refyne - Education Management, Refined",
    description:
      "The modern education management platform for learning centers, tuition centers, and academies. Manage students, track attendance, engage parents, and streamline operations.",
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
