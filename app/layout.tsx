import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Madarisuna - Simplifying Madrasah Management",
    template: "%s | Madarisuna",
  },
  description:
    "The all-in-one CRM for Islamic education institutions. Manage students, track attendance, engage parents, and streamline madrasah operations — all in one platform.",
  keywords: [
    "madrasah management",
    "Islamic education",
    "madrasah CRM",
    "student management",
    "attendance tracking",
    "parent portal",
    "Islamic school software",
    "madrasah software",
    "madarisuna",
  ],
  authors: [{ name: "Madarisuna" }],
  creator: "Madarisuna",
  publisher: "Madarisuna",
  metadataBase: new URL("https://madarisuna.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://madarisuna.com",
    siteName: "Madarisuna",
    title: "Madarisuna - Simplifying Madrasah Management",
    description:
      "The all-in-one CRM for Islamic education institutions. Manage students, track attendance, engage parents, and streamline operations.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Madarisuna - Simplifying Madrasah Management",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Madarisuna - Simplifying Madrasah Management",
    description:
      "The all-in-one CRM for Islamic education institutions. Manage students, track attendance, engage parents, and streamline operations.",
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
    "apple-mobile-web-app-title": "Madarisuna",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
