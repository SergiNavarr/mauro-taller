import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustBanner from "@/components/TrustBanner";
import ServicesGrid from "@/components/ServicesGrid";
import ProcessTimeline from "@/components/ProcessTimeline";
import RefurbishedTeaser from "@/components/RefurbishedTeaser";
import Footer from "@/components/Footer";
import LocationSection from "@/components/LocationSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <TrustBanner />
        <ServicesGrid />
        <ProcessTimeline />
        <RefurbishedTeaser />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
