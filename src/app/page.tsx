import Hero from "@/components/landing/hero";
import Stats from "@/components/landing/stats";
import HowItWorks from "@/components/landing/how-it-works";
import FeaturedListings from "@/components/landing/featured-listings";
import WhySection from "@/components/landing/why-section";
import CtaSection from "@/components/landing/cta-section";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <HowItWorks />
      <FeaturedListings />
      <WhySection />
      <CtaSection />
    </>
  );
}
