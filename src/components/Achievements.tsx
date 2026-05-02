import { Trophy, Star } from "lucide-react";
import { resumeData } from "../data/resume";

const icons = [Trophy, Star, Trophy, Star, Trophy];

export default function Achievements() {
  const { achievements } = resumeData;

  return (
    <section id="achievements" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Recognition</SectionLabel>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
          Achievements
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((ach, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div
                key={i}
                className="group bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 hover:border-amber-500/30 hover:bg-slate-800 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500/20 transition-colors">
                    <Icon size={16} className="text-amber-400" />
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{ach}</p>
                </div>
              </div>
            );
          })}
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
