import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import EnterpriseSection from "@/components/EnterpriseSection";
import ReferencesSection from "@/components/ReferencesSection";
import ContactSection from "@/components/ContactSection";
import AboutMeSection from "@/components/AboutMeSection";
import CollaborationCTASection from "@/components/CollaborationCTASection";
import OffersSection from "@/components/OffersSection";
import FeaturesSection from "@/components/FeaturesSection";
import AboutSection from "@/components/AboutSection";
import ClassesSection from "@/components/ClassesSection";
import ScheduleSection from "@/components/ScheduleSection";
import PricingSection from "@/components/PricingSection";
import RetreatSection from "@/components/RetreatSection";
import TeamSection from "@/components/TeamSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";
import PasswordDialog from "@/components/PasswordDialog";

const SITE_PASSWORD = "Spathelf2026!";

const Index = () => {
  const [unlocked, setUnlocked] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleProtectedClick = () => {
    if (!unlocked) {
      setDialogOpen(true);
    }
  };

  const handlePasswordSuccess = () => {
    setUnlocked(true);
    setDialogOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <IntroSection />
      <EnterpriseSection />
      <ReferencesSection />
      {/* vorerst ausgeblendet: Angebote für Privatpersonen */}
      {/* <OffersSection onProtectedClick={handleProtectedClick} /> */}
      <TestimonialsSection />
      <AboutMeSection />
      <CollaborationCTASection />
      <ContactSection />
      {unlocked && (
        <>
          <FeaturesSection />
          <AboutSection />
          <ClassesSection />
          <ScheduleSection />
          <PricingSection />
          <RetreatSection />
          <TeamSection />
          <FAQSection />
          <NewsletterSection />
        </>
      )}
      <Footer onProtectedClick={handleProtectedClick} />
      <PasswordDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSuccess={handlePasswordSuccess}
      />
    </div>
  );
};

export default Index;
