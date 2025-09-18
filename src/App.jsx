import React from "react";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";

function App() {
  return (
    <div className="bg-black min-h-screen font-sans">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
    </div>
  );
}

export default App;
