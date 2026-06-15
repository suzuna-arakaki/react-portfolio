import React, { useState, useRef } from "react";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";

export const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("sending");

    emailjs
      .sendForm(
        "Service_id_SuzunaArakaki",
        "template_5djf82j",
        formRef.current,
        "bn-ahlbLG1ybVuqvD",
      )
      .then(() => {
        setStatus("success");
        toast.success("Message sent successfully!");
        formRef.current?.reset();
      })
      .catch((error) => {
        console.error(error);
        setStatus("error");
        toast.error("Something went wrong. Please try again.");
      });
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="bg-[#0D111A] border border-white/5 rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row gap-12 justify-between items-center">
        {/* left content */}
        <div className="flex-1 space-y-6 max-w-md w-full">
          <h2 className="text-3xl md:text-4xl text-[#fb7185] font-serif font-medium leading-tight">
            Let's craft your{" "}
            <span className="italic text-orchid font-normal">next story</span>.
          </h2>
          <p className="text-slate-400 text-base font-sans leading-relaxed font-light">
            Currently accepting select inquiries for editorial-led digital
            products and technical consultations.
          </p>

          <div className="space-y-3 pt-4 text-xs font-sans text-slate-400">
            <div className="flex items-center gap-3">
              <span className="text-orchid">✉</span>
              <a
                href="mailto:suzuna.arakaki@gmail.com"
                className="hover:text-white transition-colors text-base"
              >
                suzuna.arakaki@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3 text-base">
              <span className="text-orchid">📍</span>
              <span>Vancouver, Cananda</span>
            </div>
          </div>
        </div>

        {/* right emailJS */}
        <div className="flex-1 w-full max-w-lg bg-obsidian-card p-6 md:p-8 rounded-xl border border-white/5">
          <form
            ref={formRef}
            onSubmit={sendEmail}
            className="space-y-4 text-xs font-sans"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] tracking-wider text-slate-400 uppercase font-medium">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full bg-[#080B11] border border-white/5 rounded p-3 text-white focus:outline-none focus:border-orchid/50 transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] tracking-wider text-slate-400 uppercase font-medium">
                  Email
                </label>
                <input
                  type="email"
                  name="contact"
                  required
                  placeholder="your@email.com"
                  className="w-full bg-[#080B11] border border-white/5 rounded p-3 text-white focus:outline-none focus:border-orchid/50 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] tracking-wider text-slate-400 uppercase font-medium">
                Subject
              </label>
              <select
                name="subject"
                className="w-full bg-[#080B11] border border-white/5 rounded p-3 text-slate-400 focus:outline-none focus:border-orchid/50 transition-colors appearance-none"
              >
                <option>New Project Inquiry</option>
                <option>Consulting / Contract</option>
                <option>General Chat</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] tracking-wider text-slate-400 uppercase font-medium">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Tell me about your vision..."
                className="w-full bg-[#080B11] border border-white/5 rounded p-3 text-white focus:outline-none focus:border-orchid/50 transition-colors resize-none"
              />
            </div>

            {/* Hidden fallback inputs */}
            <input type="hidden" name="method" value="Email" />
            <input
              type="hidden"
              name="date"
              value={new Date().toLocaleDateString()}
            />
            <input
              type="hidden"
              name="time"
              value={new Date().toLocaleTimeString()}
            />

            <button
              type="submit"
              disabled={status === "sending"}
              className="bg-[#fb7185] w-full hover:bg-[#FFB2B9] disabled:bg-slate-700 text-white font-medium py-3 rounded transition-colors tracking-wide text-xs uppercase"
            >
              {status === "sending" ? "Sending..." : "Send Inquiry"}
            </button>

            {
              status === "success" &&
                toast.success("Message sent successfully!")
              // <p className="text-emeraldAccent text-center mt-2">
              //   Message sent successfully!
              // </p>
            }
            {
              status === "error" &&
                toast.error("Something went wrong. Please try again.")
              // <p className="text-orchid text-center mt-2">
              //   Something went wrong. Please try again.
              // </p>
            }
          </form>
        </div>
      </div>
    </section>
  );
};
