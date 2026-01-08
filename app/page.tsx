import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import ExperienceGrid from "./components/sections/ExperienceGrid";
import AboutSection from "./components/sections/About";
import HowWeWorkSection from "./components/sections/HowWeWork";
import ProductsAndServices from "./components/sections/ProductsAndServices";
import PricingSection from "./components/sections/Pricing";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <ExperienceGrid />
      <AboutSection />
      <HowWeWorkSection />
      <PricingSection />
      <ProductsAndServices />
      <Footer />
    </main>
  );
}