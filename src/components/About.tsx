import { GraduationCap, Globe, Music } from "lucide-react";
import { resumeData } from "../data/resume";

export default function About() {
  const { education, additional } = resumeData;

  return (
    <section id="about" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>About</SectionLabel>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
          Education & Background
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Education */}
          <div className="lg:col-span-2 space-y-6">
            {education.map((edu, i) => (
              <div
                key={i}
                className="group bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:border-sky-500/40 hover:bg-slate-800 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-sky-500/20 transition-colors">
                    <GraduationCap size={18} className="text-sky-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <h3 className="text-white font-semibold text-base leading-tight">
                        {edu.institution}
                      </h3>
                      <span className="text-xs text-sky-400 font-medium bg-sky-500/10 px-2.5 py-1 rounded-full whitespace-nowrap">
                        {edu.duration}
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm mb-1">{edu.degree}</p>
                    <p className="text-slate-500 text-sm">
                      {edu.location} &bull; {edu.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional info */}
          <div className="space-y-6">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Globe size={16} className="text-sky-400" />
                <h3 className="text-white font-semibold text-sm">Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {additional.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 bg-slate-700 text-slate-300 text-xs rounded-full"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Music size={16} className="text-sky-400" />
                <h3 className="text-white font-semibold text-sm">Interests & Hobbies</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {additional.hobbies.map((h) => (
                  <span
                    key={h}
                    className="px-3 py-1 bg-slate-700 text-slate-300 text-xs rounded-full"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sky-400 text-xs font-semibold tracking-widest uppercase mb-3">
      {children}
    </p>
  );
}
