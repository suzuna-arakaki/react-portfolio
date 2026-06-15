import React from "react";
import devPhoto from "../assets/dev-photo-gemini.png";
import { motion } from "motion/react";

export const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.section
      id="hero"
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      // viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 1,
        ease: "easeOut",
      }}
      className="min-h-screen pt-32 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-12 max-w-7xl mx-auto"
    >
      {/* Left colums */}
      <div className="flex-1 space-y-6 max-w-5xl md:max-w-l">
        <div className="inline-flex items-center gap-2 bg-obsidian-card border border-violetAccent/20 px-3 py-1 rounded-full text-[10px] tracking-widest text-violetAccent uppercase font-sans">
          {/* <span className="w-1.5 h-1.5 rounded-full bg-violetAccent animate-pulse" /> */}
          Full-Stack Architect
        </div>

        <h1 className="text-4xl md:text-6xl text-white leading-tight font-medium">
          Building Digital <br />
          <span className="italic text-orchid font-normal text-[#fb7185]">
            Narratives
          </span>{" "}
          with Code.
        </h1>

        {/* <p className="text-slate-400 text-sm md:text-base leading-relaxed font-sans font-light">
          Bridging the gap between conceptual intellectualism and technical
          precision. I craft software that tells a story and experiences that
          resonate.
        </p> */}

        <div className="flex items-center gap-4 pt-4 text-xs font-sans tracking-wider">
          <button
            onClick={() => scrollToSection("projects")}
            className="bg-[#fb7185] hover:bg-[#FFB2B9] bg-orchid hover:bg-orchid-600 text-white px-6 py-3 rounded-md transition-all flex items-center gap-2 font-medium group"
          >
            Explore My Work
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="border border-slate-700 hover:border-slate-500 text-white px-6 py-3 rounded-md transition-colors font-medium"
          >
            Get In Touch
          </button>
        </div>
      </div>

      {/* Right colums */}
      <div className="flex-1 relative w-full max-w-lg lg:max-w-none flex justify-center">
        <div className="relative bg-obsidian-card p-4 rounded-xl border border-white/5 shadow-2xl">
          <div className="bg-[#07090E] rounded-lg p-2 border border-white/5 aspect-4/3 w-460px max-w-full flex items-center justify-center relative overflow-hidden">
            {/* <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size:24px_24px" /> */}
            {/* <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }}> */}
            <img src={devPhoto} alt="dev-photo-gemini" />
            {/* </motion.button> */}
          </div>

          {/* <div className="absolute -bottom-4 -left-4 bg-obsidian-light/90 border border-white/10 backdrop-blur-md p-4 rounded-lg shadow-xl min-w-140px">
            <div className="text-xl font-serif text-orchid font-semibold">
              99.9%
            </div>
            <div className="text-[9px] text-slate-400 tracking-wider font-sans uppercase mt-0.5">
              Efficiency & Uptime
            </div>
          </div> */}
        </div>
      </div>
    </motion.section>
  );
};
