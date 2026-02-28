import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PainPoints from '@/components/PainPoints';
import Consequences from '@/components/Consequences';
import CTA from '@/components/CTA';
import Features from '@/components/Features';
import FeatureCards from '@/components/FeatureCards';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import FeatureGrid from '@/components/FeatureGrid';
import CTABottom from '@/components/CTABottom';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Refyne",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Tuition management software built for tuition centres and academies. Manage students, track attendance, engage parents, and streamline your tuition centre operations.",
  url: "https://refyne.so",
  offers: {
    "@type": "Offer",
    price: "35.00",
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
        <PainPoints />
        <Consequences />
        <CTA />
        <Features />
        <FeatureCards />
        <Testimonials />
        <Pricing />
        <FeatureGrid />
        <CTABottom />
      </main>
      <Footer
        brandName="Refyne"
        tagline="Tuition management software built for tuition centres and academies. Manage students, track attendance, and engage parents — all in one platform."
        ctaText="Get Started"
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
        copyright="All Rights Reserved © 2025 Refyne"
        credits={{
          text: "Built with ❤️ for Education",
          link: "#"
        }}
      />
    </>
  );
}
