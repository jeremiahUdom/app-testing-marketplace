import Hero from "@/components/landing/hero/Hero";
import HowItWorks from "@/components/landing/howitworks/HowItWorks";
import Footer from "@/components/layout/footer/Footer";
import WhyTestas from "@/components/landing/whytestas/WhyTestas";
import FeaturedCampaigns from "@/features/campaign/components/FeaturedCampaigns";
import { mockCampaigns } from "@/features/campaign/constants/mockCampaigns";
import FAQ from "@/features/faq/components/FAQ";
import { mockFAQs } from "@/features/faq/constants/mockfaqs";
import Navbar from "@/components/layout/navbar/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1 bg-background">
        <Hero />
        <HowItWorks />
        <WhyTestas />
        <FeaturedCampaigns campaigns={mockCampaigns} />
        <FAQ faqs={mockFAQs} />
      </main>
      <Footer />
    </>
  );
}
