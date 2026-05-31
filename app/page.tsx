import Navbar from '@/components/Navbar';
import Hero from '@/components/landing/Hero';
import ProblemSection from '@/components/landing/ProblemSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import TestimonialsSection from '@/components/landing/TestimonialsSection';
import PricingSection from '@/components/landing/PricingSection';
import FAQSection from '@/components/landing/FAQSection';
import BlogSection from '@/components/landing/BlogSection';
import CTARevealSection from '@/components/landing/CTARevealSection';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "TuitionSpace",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "A full operations platform for tuition centres and independent tutors. Manage students, track attendance, collect payments, and communicate with parents.",
  url: "https://tuitionspace.co",
  offers: [
    {
      "@type": "Offer",
      name: "Solo",
      price: "15.00",
      priceCurrency: "GBP",
      priceValidUntil: "2026-12-31",
    },
    {
      "@type": "Offer",
      name: "Centre",
      price: "49.00",
      priceCurrency: "GBP",
      priceValidUntil: "2026-12-31",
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
      <div style={{ position: "relative", zIndex: 1, background: "#f7f5f2" }}>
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
