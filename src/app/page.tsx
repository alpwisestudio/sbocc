import Band from "@/components/Band";
import Corsi from "@/components/Corsi";
import Discipline from "@/components/Discipline";
import Eventi from "@/components/Eventi";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Scuola from "@/components/Scuola";
import Spazio from "@/components/Spazio";
import Cursor from "@/components/motion/Cursor";
import SmoothScroll from "@/components/motion/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <a href="#main" className="skip">
        Vai al contenuto
      </a>
      <Intro />
      <Cursor />
      <div className="page">
        <Hero />
        <main id="main" className="page-main">
          <Band />
          <Scuola />
          <Corsi />
          <Discipline />
          <Eventi />
          <Spazio />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
