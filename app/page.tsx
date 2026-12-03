import Hero from "@/components/landing/hero";
import HowItWorks from "@/components/landing/how-it-works";
import Cta from "@/components/landing/cta";
import Navbar from "@/features/navigations/components/navbar";
import Footer from "@/features/navigations/components/footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1">
        <Hero />
        <HowItWorks />
        <Cta />
      </main>
      <Footer />
    </>
  );
}

export default Home;
