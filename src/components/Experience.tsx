import { Briefcase } from "lucide-react";
import { resumeData } from "../data/resume";

export default function Experience() {
  const { internships } = resumeData;

  return (
    <section id="experience" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Experience</SectionLabel>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
          Internships
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 top-5 bottom-5 w-px bg-slate-800 hidden sm:block" />

          <div className="space-y-8">
            {internships.map((intern, i) => (
              <div key={i} className="sm:pl-16 relative">
                {/* Dot */}
                <div className="hidden sm:flex absolute left-0 top-0 w-10 h-10 rounded-full bg-slate-900 border-2 border-sky-500/50 items-center justify-center">
                  <Briefcase size={16} className="text-sky-400" />
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-sky-500/30 transition-colors duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-white font-bold text-lg">{intern.company}</h3>
                      <p className="text-sky-400 text-sm font-medium">{intern.role}</p>
                    </div>
                    <span className="text-xs text-slate-400 bg-slate-800 px-3 py-1.5 rounded-lg whitespace-nowrap">
                      {intern.duration}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {intern.points.map((point, j) => (
                      <li key={j} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-500/60 flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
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
