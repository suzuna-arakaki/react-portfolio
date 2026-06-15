import React from "react";

export const Navbar: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0A0D14]/80 backdrop-blur-md border-b border-white/5 px-6 md:px-16 py-4 flex justify-between items-center">
      <div className="text-white font-serif text-lg font-semibold tracking-wide">
        Suzuna's portfolio
      </div>
      <div className="flex items-center gap-8 text-xs font-sans tracking-widest text-slate-400 uppercase">
        <button
          onClick={() => scrollToSection("hero")}
          className="hover:text-orchid transition-colors"
        >
          Top
        </button>
        <button
          onClick={() => scrollToSection("projects")}
          className="hover:text-orchid transition-colors"
        >
          Work
        </button>
        <button
          onClick={() => scrollToSection("about")}
          className="hover:text-orchid transition-colors"
        >
          About
        </button>
        <button
          onClick={() => scrollToSection("contact")}
          className="hover:text-orchid transition-colors"
        >
          Contact
        </button>
        {/* <span className="text-slate-600">|</span>
        <button className="text-slate-400 hover:text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
            />
          </svg>
        </button> */}
      </div>
    </nav>
  );
};
