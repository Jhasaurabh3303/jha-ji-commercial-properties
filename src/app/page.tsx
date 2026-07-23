import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Gallery from "../components/Gallery";
import Facilities from "../components/Facilities";
import CTA from "../components/CTA";
import Contact from "../components/Contact";
import Location from "../components/Location";
import Footer from "../components/Footer";
import FloatingButtons from "../components/FloatingButtons";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Gallery />
      <Facilities />
      <CTA />
      <Contact />
      <Location />
      <Footer />
      <FloatingButtons />
    </>
  );
}