import Navbar from '@/components/Navbar';
import Hero from '@/components/landing/Hero';
import PainPoints from '@/components/PainPoints';
import Consequences from '@/components/Consequences';
import CTA from '@/components/CTA';
import FeaturesSection from '@/components/landing/FeaturesSection';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import MobileApps from '@/components/MobileApps';
import FAQ from '@/components/FAQ';
import CTABottom from '@/components/CTABottom';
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
      <ScrollToTop />
      <Navbar />
      <main>
        <Hero />
        <FeaturesSection />
        <PainPoints />
        <Consequences />
        <CTA />
        <Testimonials />
        <Pricing />
        <MobileApps />
        <FAQ />
        <CTABottom />
      </main>
      <Footer />
    </>
  );
}
