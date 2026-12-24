import { MotionConfig } from "framer-motion";
import { useUserPreferences } from "@/hooks/useUserPreferences.js";
import Hero from "@/features/home/components/Hero.jsx";
import PromoCarousel from "@/features/home/components/PromoCarousel.jsx";
import HealthcareSystems from "@/features/home/components/HealthcareSystems.jsx";
import HowItWorks from "@/features/home/components/HowItWorks.jsx";
import WhyChooseMedighar from "@/features/home/components/WhyChooseMedighar.jsx";
import FeaturedServices from "@/features/home/components/FeaturedServices.jsx";
import FAQ from "@/features/home/components/FAQ.jsx";
import CTA from "@/features/home/components/CTA.jsx";
import Footer from "@/features/home/components/Footer.jsx";

function HomePage() {
  const { preferences } = useUserPreferences();

  // The in-app "reduced motion" preference forces reduced motion for every
  // framer-motion animation on this page; otherwise the operating system
  // setting is respected.
  return (
    <MotionConfig reducedMotion={preferences.reducedMotion ? "always" : "user"}>
      <Hero />
      <PromoCarousel />
      <HealthcareSystems />
      <HowItWorks />
      <WhyChooseMedighar />
      <FeaturedServices />
      <FAQ />
      <CTA />
      <Footer />
    </MotionConfig>
  );
}

export default HomePage;
