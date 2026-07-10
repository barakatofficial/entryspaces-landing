import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProblemSection from '@/components/ProblemSection';
import FeaturesSection from '@/components/FeaturesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import BlogSection from '@/components/BlogSection';
import CTARevealSection from '@/components/CTARevealSection';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Entryspaces",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "An AI get-hired workspace that builds a standout, truthful CV from real experience and helps job-seekers reach the people who hire directly.",
  offers: [
    {
      "@type": "Offer",
      name: "Free",
      price: "0.00",
      priceCurrency: "GBP",
    },
    {
      "@type": "Offer",
      name: "Pro",
      price: "12.00",
      priceCurrency: "GBP",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Content sits above the sticky footer */}
      <div style={{ position: "relative", zIndex: 1, background: "var(--bg-primary)" }}>
        <ScrollToTop />
        <Navbar />
        <main>
          <Hero />
          <ProblemSection />
          <FeaturesSection />
          <TestimonialsSection />
          <PricingSection />
          <FAQSection />
          <BlogSection />
          <CTARevealSection />
        </main>
      </div>
      {/* Footer sticks to the bottom and is revealed as content scrolls away */}
      <div style={{ position: "sticky", bottom: 0, zIndex: 0 }}>
        <Footer />
      </div>
    </>
  );
}
