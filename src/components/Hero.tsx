import { Github, Linkedin, Mail, Phone, ExternalLink, ArrowDown } from "lucide-react";
import { resumeData } from "../data/resume";

export default function Hero() {
  const { name, title, objective, contact } = resumeData;

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden bg-slate-950"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-24 pt-32">
        <div className="max-w-3xl">
          <p className="text-sky-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Hello, I'm
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-4">
            {name}
          </h1>
          <p className="text-xl sm:text-2xl text-slate-400 font-light mb-6">{title}</p>
          <p className="text-slate-400 text-base leading-relaxed max-w-2xl mb-10">
            {objective}
          </p>

          <div className="flex flex-wrap gap-3 mb-12">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white text-sm font-medium rounded-lg transition-colors"
            >
              <Mail size={15} />
              Get in Touch
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-lg transition-colors border border-slate-700"
            >
              <Github size={15} />
              GitHub
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-lg transition-colors border border-slate-700"
            >
              <Linkedin size={15} />
              LinkedIn
            </a>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-2 text-slate-500 hover:text-slate-300 text-sm transition-colors"
            >
              <Phone size={13} />
              {contact.phone}
            </a>
            <a
              href={contact.leetcode}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-slate-500 hover:text-slate-300 text-sm transition-colors"
            >
              <ExternalLink size={13} />
              LeetCode
            </a>
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          const el = document.querySelector("#about");
          el?.scrollIntoView({ behavior: "smooth" });
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 hover:text-slate-400 transition-colors group"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}
