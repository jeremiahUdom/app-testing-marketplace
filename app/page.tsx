import Hero from "@/components/landing/hero/Hero";
import HowItWorks from "@/components/landing/howitworks/HowItWorks";
import Footer from "@/components/layout/Footer";
import WhyTestas from "@/components/landing/whytestas/WhyTestas";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1">
        <Hero />
        <HowItWorks />
        <WhyTestas />
      </main>
      <Footer />
    </>
  );
}
