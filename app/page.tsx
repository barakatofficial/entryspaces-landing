import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ParallaxText from '@/components/ParallaxText';
import BentoFeatures from '@/components/BentoFeatures';
import Steps from '@/components/Steps';
import PainPoints from '@/components/PainPoints';
import Impacts from '@/components/Impacts';
import ContentSections from '@/components/ContentSections';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Madarisuna",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "The all-in-one CRM for Islamic education institutions. Manage students, track attendance, engage parents, and streamline madrasah operations.",
  url: "https://madarisuna.com",
  offers: {
    "@type": "Offer",
    price: "30.00",
    priceCurrency: "GBP",
    priceValidUntil: "2026-12-31",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    ratingCount: "500",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollToTop />
      <Navbar />
      <main>
        <Hero />
        <ParallaxText />
        <BentoFeatures />
        <Steps />
        <PainPoints />
        <Impacts />
        <ContentSections />
      </main>
      <Footer
        brandName="Madarisuna"
        tagline="Transform your madrasah management with our comprehensive platform designed specifically for Islamic institutions. Streamline operations and engage your community."
        ctaText="Get Started Free"
        ctaLink="#"
        sections={[
          {
            title: "Sections",
            links: [
              { text: "Features", href: "#features" },
              { text: "Benefits", href: "#benefits" },
              { text: "How It Works", href: "#how-it-works" },
              { text: "Pricing", href: "#pricing" },
              { text: "FAQ", href: "#faq" }
            ]
          },
          {
            title: "Socials",
            links: [
              { text: "Instagram", href: "https://www.instagram.com/", external: true },
              { text: "Twitter/X", href: "https://x.com/", external: true },
              { text: "LinkedIn", href: "https://www.linkedin.com/", external: true }
            ]
          },
          {
            title: "Legal",
            links: [
              { text: "Privacy Policy", href: "/privacy" },
              { text: "Terms of Service", href: "/terms" },
              { text: "Contact Us", href: "/contact" }
            ]
          }
        ]}
        copyright="All Rights Reserved © 2025 Madarisuna"
        credits={{
          text: "Built with ❤️ for Islamic Education",
          link: "#"
        }}
      />
    </>
  );
}
