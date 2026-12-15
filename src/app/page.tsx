import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import CoursesSection from "@/components/CoursesSection";
import ScheduleSection from "@/components/ScheduleSection";
import TranslationSection from "@/components/TranslationSection";
import PlacementTestSection from "@/components/PlacementTestSection";
import ResourcesSection from "@/components/ResourcesSection";
import RegistrationSection from "@/components/RegistrationSection";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <WhyChooseUs />
        <CoursesSection />
        <ScheduleSection />
        <TranslationSection />
        <PlacementTestSection />
        <ResourcesSection />
        <RegistrationSection />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
