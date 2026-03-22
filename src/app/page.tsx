import HeroSection from "@/components/HeroSection";
import EcosystemGrid from "@/components/EcosystemGrid";
import ActivityDashboard from "@/components/ActivityDashboard";
import PartnersSection from "@/components/PartnersSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <EcosystemGrid />
      <ActivityDashboard />
      <PartnersSection />
      <CTASection />
    </>
  );
}
