import { Github, Calendar, ArrowUpRight } from "lucide-react";
import { resumeData } from "../data/resume";

export default function Projects() {
  const { projects } = resumeData;

  return (
    <section id="projects" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Work</SectionLabel>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Featured Projects
        </h2>
        <p className="text-slate-400 text-base mb-12 max-w-xl">
          A selection of projects built with a focus on performance, scalability, and real-world impact.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface Project {
  title: string;
  stack: string[];
  date: string;
  github: string;
  points: string[];
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const accentColors = [
    "from-sky-500/10 to-cyan-500/5 border-sky-500/20 hover:border-sky-500/50",
    "from-emerald-500/10 to-teal-500/5 border-emerald-500/20 hover:border-emerald-500/50",
    "from-amber-500/10 to-orange-500/5 border-amber-500/20 hover:border-amber-500/50",
  ];
  const tagColors = [
    "bg-sky-500/10 text-sky-300",
    "bg-emerald-500/10 text-emerald-300",
    "bg-amber-500/10 text-amber-300",
  ];
  const dotColors = ["bg-sky-500", "bg-emerald-500", "bg-amber-500"];
  const iconColors = ["text-sky-400", "text-emerald-400", "text-amber-400"];
  const btnColors = [
    "hover:text-sky-400 hover:bg-sky-500/10",
    "hover:text-emerald-400 hover:bg-emerald-500/10",
    "hover:text-amber-400 hover:bg-amber-500/10",
  ];

  const color = index % 3;

  return (
    <div
      className={`group relative bg-gradient-to-br ${accentColors[color]} bg-slate-800/60 border rounded-xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/50`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-white font-bold text-base leading-snug mb-2 pr-2">
            {project.title}
          </h3>
          <div className="flex items-center gap-1.5 text-slate-500 text-xs">
            <Calendar size={11} />
            <span>{project.date}</span>
          </div>
        </div>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className={`flex-shrink-0 p-2 rounded-lg border border-slate-700 text-slate-400 transition-all duration-200 ${btnColors[color]}`}
        >
          <Github size={15} />
        </a>
      </div>

      {/* Stack tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.stack.map((s) => (
          <span
            key={s}
            className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${tagColors[color]}`}
          >
            {s}
          </span>
        ))}
      </div>

      {/* Points */}
      <ul className="space-y-2 flex-1">
        {project.points.map((pt, j) => (
          <li key={j} className="flex gap-2.5 text-slate-400 text-xs leading-relaxed">
            <span
              className={`mt-1.5 w-1 h-1 rounded-full ${dotColors[color]} flex-shrink-0 opacity-70`}
            />
            {pt}
          </li>
        ))}
      </ul>

      {/* Footer link */}
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className={`mt-5 flex items-center gap-1 text-xs font-medium ${iconColors[color]} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      >
        View on GitHub <ArrowUpRight size={12} />
      </a>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sky-400 text-xs font-semibold tracking-widest uppercase mb-3">
      {children}
    </p>
  );
}
