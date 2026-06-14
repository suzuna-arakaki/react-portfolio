// import React from 'react';
import { Navbar } from "./components/Navigations/Navbar";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Footer } from "./components/Navigations/Footer";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <div className="min-h-screen bg-[#0A0D14] bg-gradient-glow relative overflow-x-hidden">
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] bg-size:24px_24px pointer-events-none" />

      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Contact />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
