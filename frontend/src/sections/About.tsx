import React from "react";
import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  // SiSupabase,
  SiMongodb,
  SiGit,
  SiFigma,
} from "react-icons/si";
import DevPhotoGemini from "../assets/dev-photo-gemini.png";
import { motion } from "motion/react";

export const About: React.FC = () => {
  const skills = [
    {
      name: "React",
      icon: <SiReact className="text-[#61DAFB]" />,
      desc: "SPA / Component Architecture",
    },
    {
      name: "TypeScript",
      icon: <SiTypescript className="text-[#3178C6]" />,
      desc: "Type-Safe Development",
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss className="text-[#38BDF8]" />,
      desc: "Utility-First Styling",
    },
    {
      name: "Node.js",
      icon: <SiNodedotjs className="text-[#339933]" />,
      desc: "Server-side Logic & APIs",
    },
    {
      name: "MongoDB",
      icon: <SiMongodb className="text-[#47A248]" />,
      desc: "NoSQL Data Modeling",
    },
    {
      name: "Git & GitHub",
      icon: <SiGit className="text-[#F05032]" />,
      desc: "Version Control & Collaboration",
    },
    {
      name: "Figma",
      icon: <SiFigma className="text-[#F24E1E]" />,
      desc: "UI/UX High-Fidelity Design",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 px-6 md:px-16 max-w-7xl mx-auto space-y-28"
    >
      <div className="flex flex-col md:flex-row gap-12 items-center md:items-start justify-between">
        <div className="w-65 h-65 aspect-square bg-liner-to-tr from-rose-500/20 via-purple-500/10 to-transparent rounded-full border border-white/10 p-1 flex items-center justify-center overflow-hidden shadow-2xl shrink-0 mx-auto md:mx-0">
          <div className="w-full h-full bg-obsidian-card rounded-full flex items-center justify-center text-slate-500 font-serif italic text-xs relative overflow-hidden">
            <img src={DevPhotoGemini} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* on the right */}
        <div className="flex-1 space-y-6 max-w-2xl w-full overflow-hidden">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            // viewport={{ once: true, margin: "-10% 0px" }}
            transition={{
              duration: 2,
              ease: "easeOut",
            }}
          >
            <div className="inline-block text-[15px] tracking-widest text-orchid uppercase font-sans font-medium">
              01 / Background & Philosophy
            </div>
            <h2 className="text-2xl md:text-4xl text-[#fb7185] font-medium font-serif">
              Code as Craft
            </h2>
            <div className="text-slate-400 text-xs md:text-base font-sans space-y-4 leading-relaxed font-light">
              <p>
                I bridge the gap between logical architecture and precise visual
                identity. Transitioning from a background rooted in
                human-centric service, I bring an innate understanding of user
                needs into software engineering—ensuring that every line of code
                serves a purpose and tells a seamless story.
              </p>
              <p>
                Currently based in Vancouver, I am expanding my boundaries in
                full-stack architecture. From engineering real-time data flow
                with Node.js and interactive front-ends to building structured
                full-stack ecosystems, my focus is always on high-fidelity
                performance.
              </p>
              <p className="italic text-violetAccent font-serif text-base font-normal pl-4 border-l-2 border-orchid/40 text-slate-300">
                "The goal isn't just to write code that works, but to architect
                environments that elevate the digital experience."
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* bottom area */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        // viewport={{ once: true, margin: "-10% 0px" }}
        transition={{
          duration: 2,
          ease: "easeOut",
        }}
        className="space-y-12"
      >
        <div className="space-y-2">
          <div className="text-[15px] tracking-widest text-violetAccent uppercase font-sans font-medium">
            02 / Technical Ecosystem
          </div>
          <h3 className="text-xl md:text-4xl text-[#fb7185] font-serif font-medium">
            Strategic Competencies
          </h3>
          <p className="text-slate-500 text-base font-sans max-w-xl">
            A specialized toolkit tailored for modern web applications,
            combining pixel-perfect design with secure backend integration.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-obsidian-card border border-white/5 p-4 rounded-xl flex items-center gap-4 hover:border-white/10 hover:bg-obsidian-light/40 transition-all group"
            >
              <div className="text-3xl p-2 rounded bg-[#0A0D14] border border-white/5 transition-transform group-hover:scale-110 duration-300">
                {skill.icon}
              </div>

              <div className="space-y-0.5">
                <div className="text-base font-sans font-medium text-white group-hover:text-orchid transition-colors">
                  {skill.name}
                </div>
                <div className="text-[13px] font-sans text-slate-500 font-light truncate max-w-140px">
                  {skill.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
