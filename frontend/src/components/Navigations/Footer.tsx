import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/5 mx-6 md:mx-16 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-sans tracking-wider text-slate-500">
      <div className="space-y-1 text-center sm:text-left">
        <div className="text-white font-serif font-medium tracking-normal text-xs">
          Suzuna's portfolio
        </div>
        <div>&copy; 2026 Full-Stack Developer. All rights reserved.</div>
      </div>
      <div className="flex gap-6 uppercase text-xs">
        <a
          href="https://github.com/suzuna-arakaki"
          target="_blank"
          className="hover:text-white transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/suzuna-arakaki-6a0918380/"
          target="_blank"
          className="hover:text-white transition-colors"
        >
          LinkedIn
        </a>
        <a
          href="https://x.com/000suzuna000"
          target="_blank"
          className="hover:text-white transition-colors"
        >
          X
        </a>
      </div>
    </footer>
  );
};
