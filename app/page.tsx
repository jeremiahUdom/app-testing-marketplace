import Hero from "@/components/landing/hero/Hero";
import HowItWorks from "@/components/landing/howitworks/HowItWorks";
import Footer from "@/components/layout/footer/Footer";
import WhyTestas from "@/components/landing/whytestas/WhyTestas";
import FeaturedCampaigns from "@/features/campaigns/components/FeaturedCampaigns";
import { mockCampaigns } from "@/features/campaigns/lib/constants/mockCampaigns";
import FAQ from "@/components/landing/faq/components/FAQ";
import Navbar from "@/components/layout/navbar/Navbar";

export default function Home() {
  const featuredCampaigns = []

  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1">
        <Hero />
        <HowItWorks />
        <WhyTestas />
        {featuredCampaigns.length === 3 && <FeaturedCampaigns campaigns={mockCampaigns} />}
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
