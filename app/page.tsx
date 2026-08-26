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
import { faqs } from '@/lib/faq';

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Entryspaces",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "A career planning and job application workspace that connects one reusable Profile, a Report on your role fit and application quality, a Protocol of practical next steps, application materials and interview preparation.",
  offers: {
    "@type": "Offer",
    name: "Entryspaces subscription — special offer",
    price: "11.99",
    priceCurrency: "GBP",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: "11.99",
      priceCurrency: "GBP",
      billingDuration: "P1M",
    },
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Content sits above the sticky footer */}
      <div style={{ position: "relative", zIndex: 1, background: "var(--bg-primary)" }}>
        <ScrollToTop />
        <Navbar />
        <main>
          <Hero />
          <ProblemSection />
          <FeaturesSection />
          <BlogSection />
          <TestimonialsSection />
          <PricingSection />
          <FAQSection />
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
