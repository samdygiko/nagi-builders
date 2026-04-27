import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import ServiceArea from "@/components/ServiceArea";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <TrustStrip />
      <Services />
      <About />
      <Projects />
      <Process />
      <Testimonials />
      <ServiceArea />
      <Contact />
      <Footer />
      <FloatingButtons />
    </>
  );
}
