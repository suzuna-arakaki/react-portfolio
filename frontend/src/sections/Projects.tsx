import React from "react";
import BeautySalonImage from "../assets/team-projects/beauty-salon.png";
import DotAndBoxImage from "../assets/team-projects/dot-and-box.png";
import PerPartyImage from "../assets/team-projects/petParty.png";
import { motion } from "motion/react";

interface Project {
  title: string;
  description: string;
  linkTag: string;
  tags: {
    name: string;
    type:
      | "next"
      | "graphql"
      | "shopify"
      | "tailwind"
      | "react"
      | "node"
      | "aws"
      | "html"
      | "css"
      | "scss";
  }[];
  image: string;
  isActualImage: boolean;
}

export const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: "Beauty salon",
      description:
        "Professional makeup and hairstyle studio website offering customizable beauty services and makeup classes in Vancouver.",
      linkTag:
        "https://cornerstone-ciccc.github.io/web-1-final-project-team-four/",
      tags: [
        { name: "HTML", type: "html" },
        { name: "SCSS", type: "scss" },
      ],
      image: BeautySalonImage,
      isActualImage: true,
    },
    {
      title: "Dot And Box",
      description:
        "Dots and Boxes is a strategic pencil-and-paper game where players take turns drawing single horizontal or vertical lines between grid points, aiming to complete the fourth side of a 1 x 1 square to claim the box and earn a point.",
      linkTag:
        "https://github.com/Cornerstone-CICCC/nodejs-final-project-takaki_suzuna_nodejs_final",
      tags: [
        { name: "NODE.JS", type: "node" },
        { name: "TAILWIND", type: "tailwind" },
      ],
      image: DotAndBoxImage,
      isActualImage: true,
    },
    {
      title: "Pet Party",
      description:
        "PetParty is a comprehensive one-stop platform where pet owners can easily search for and find essential pet foods, entertaining toys, and vital medical care services all in one place.",
      linkTag:
        "https://github.com/Cornerstone-CICCC/react-js-midterm-project-diana_suzuna",
      tags: [
        { name: "NODE.JS", type: "node" },
        { name: "REACT", type: "react" },
      ],
      image: PerPartyImage,
      isActualImage: true,
    },
  ];

  return (
    <motion.section
      id="projects"
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      // viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 2,
        ease: "easeOut",
      }}
      className="py-24 px-6 md:px-16 max-w-7xl mx-auto space-y-12"
    >
      <div>
        <h2 className="text-2xl md:text-3xl text-white font-medium">
          Selected Case Studies
        </h2>
        {/* <p className="text-slate-400 text-xs font-sans mt-2 max-w-xl leading-relaxed">
          A curated collection of projects that define my philosophy: where
          performance meets elegant editorial design.
        </p> */}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="bg-obsidian-card border border-white/5 rounded-xl overflow-hidden group hover:border-white/10 transition-all flex flex-col"
          >
            {/* Dummy project image */}
            <div
              className={`h-48 bg-liner-to-b ${project.image} p-6 flex items-center justify-center border-b border-white/5 relative overflow-hidden`}
            >
              {project.isActualImage ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                />
              ) : (
                <div
                  className={`w-full h-full bg-liner-to-b ${project.image} p-6 flex items-center justify-center`}
                >
                  <div className="w-full h-full border border-white/5 rounded bg-obsidian/40 backdrop-blur-sm opacity-80 group-hover:scale-105 transition-transform" />
                </div>
              )}
              {/* <div className="w-full h-full border border-white/5 rounded bg-obsidian/40 backdrop-blur-sm opacity-80 group-hover:scale-105 transition-transform" /> */}
            </div>

            {/* contents area */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex gap-2">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className={`text-[9px] font-sans tracking-widest px-2 py-0.5 rounded uppercase font-medium
                        ${tag.type === "next" || tag.type === "node" ? "bg-purple-950 text-purple-300" : ""}
                        ${tag.type === "graphql" || tag.type === "aws" ? "bg-rose-950 text-rose-300" : ""}
                        ${tag.type === "react" || tag.type === "tailwind" ? "bg-blue-800 text-slate-300" : ""}
                        ${tag.type === "html" || tag.type === "scss" ? "bg-yellow-800 text-slate-300" : ""}
                      `}
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>

                <h3 className="text-lg text-white font-medium font-serif">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-xs font-sans leading-relaxed">
                  {project.description}
                </p>
              </div>

              <a
                href={project.linkTag}
                target="_blank"
                className="inline-flex items-center gap-1.5 text-xs font-san font-medium hover:text-orchid transition-colors pt-2 group/link text-[#fb7185]"
              >
                View Study
                <span className="text-[10px] transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform text-[#fb7185]">
                  ↗
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
};
