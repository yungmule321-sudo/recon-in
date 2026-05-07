import Navbar from "@/components/recon/Navbar";
import Hero from "@/components/recon/Hero";
import Marquee from "@/components/recon/Marquee";
import About from "@/components/recon/About";
import Services from "@/components/recon/Services";
import Projects from "@/components/recon/Projects";
import WhyUs from "@/components/recon/WhyUs";
import Industries from "@/components/recon/Industries";
import CTA from "@/components/recon/CTA";
import Contact from "@/components/recon/Contact";
import Footer from "@/components/recon/Footer";
import WhatsAppFab from "@/components/recon/WhatsAppFab";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Projects />
      <WhyUs />
      <Industries />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppFab />
    </main>
  );
};

export default Index;
