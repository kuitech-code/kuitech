import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import PortfolioSection from "./components/PortfolioSection";
import Contact from "./components/Contact";
import FloatingCallButton from "./components/FloatingCallButton";

export default function App() {
  return (
    <div className="min-h-screen bg-[#060b19] text-slate-50 selection:bg-sky-500/30 selection:text-sky-200">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <PortfolioSection />
        <Contact />
      </main>
      <FloatingCallButton />
    </div>
  );
}
