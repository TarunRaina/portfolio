import { Code2, Wrench, Layers, Sparkles } from "lucide-react";
import { resumeData } from "../data/resume";

const categories = [
  {
    icon: Code2,
    label: "Languages",
    key: "languages" as const,
    color: "text-sky-400",
    bg: "bg-sky-500/10",
    ring: "ring-sky-500/20",
  },
  {
    icon: Wrench,
    label: "Developer Tools",
    key: "tools" as const,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    ring: "ring-emerald-500/20",
  },
  {
    icon: Layers,
    label: "Frameworks",
    key: "frameworks" as const,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    ring: "ring-amber-500/20",
  },
  {
    icon: Sparkles,
    label: "Areas of Interest",
    key: "interests" as const,
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    ring: "ring-rose-500/20",
  },
];

export default function Skills() {
  const { skills } = resumeData;

  return (
    <section id="skills" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Skills</SectionLabel>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
          Technical Expertise
        </h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {categories.map(({ icon: Icon, label, key, color, bg, ring }) => (
            <div
              key={key}
              className={`bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors duration-300`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-9 h-9 rounded-lg ${bg} ring-1 ${ring} flex items-center justify-center`}>
                  <Icon size={16} className={color} />
                </div>
                <h3 className="text-white font-semibold text-sm">{label}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills[key].map((skill) => (
                  <Pill key={skill} label={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certification */}
        <div className="mt-8">
          <h3 className="text-slate-400 text-xs font-semibold tracking-widest uppercase mb-5">
            Certification
          </h3>
          {resumeData.certifications.map((cert, i) => (
            <div
              key={i}
              className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-sky-500/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-sky-400" />
                <span className="text-white text-sm font-medium">{cert.title}</span>
              </div>
              <span className="text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-full">
                {cert.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pill({ label }: { label: string }) {
  return (
    <span className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-lg hover:border-slate-600 hover:text-white transition-colors cursor-default">
      {label}
    </span>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sky-400 text-xs font-semibold tracking-widest uppercase mb-3">
      {children}
    </p>
  );
}
