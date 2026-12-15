import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedCoursesSection from "@/components/FeaturedCoursesSection";
import PlacementTestBanner from "@/components/PlacementTestBanner";
import TestimonialsSection from "@/components/TestimonialsSection";
import RegistrationSection from "@/components/RegistrationSection";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <FeaturedCoursesSection />
      <PlacementTestBanner />
      <TestimonialsSection />
      <RegistrationSection />
    </>
  );
}
