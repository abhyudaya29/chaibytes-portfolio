import HomeNavigation from "@/components/navigation/HomeNavigation";
import HeroSection from "@/components/hero/HeroSection";
import Partners from "@/components/agency/Partners";
import Services from "@/components/agency/Services";
import Process from "@/components/agency/Process";
import Work from "@/components/agency/Work";
import Stack from "@/components/agency/Stack";
import Proof from "@/components/agency/Proof";
import Engagement from "@/components/agency/Engagement";
import About from "@/components/agency/About";
import Faq from "@/components/agency/Faq";
import Contact from "@/components/agency/Contact";
import Footer from "@/components/agency/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-bg-base font-body text-text-primary selection:bg-accent-primary selection:text-bg-base">
      <HomeNavigation />
      <main>
        <HeroSection />
        <Partners />
        <Services />
        <Process />
        <Work />
        <Stack />
        <Proof />
        <Engagement />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
