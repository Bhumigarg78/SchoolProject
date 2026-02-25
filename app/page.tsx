import About from "./components/About";
import Contact from "./components/Contact";
import Faculties from "./components/Faculties";
import Facilities from "./components/Faculties";
import Footer from "./components/Footer";
import Hero from "./components/hero/Hero";
import Lab from "./components/Lab";
import Navbar from "./components/Navbar";
import Programs from "./components/Programs";
import Services from "./components/Services";


export default function Home() {
  return (
    <main className="scroll-smooth">
      <Navbar />
      <Hero />
       <About />
      <Services />
      <Programs />
      <Lab />
    <Faculties/>
      <Contact />
      <Footer />
    </main>
  );
}