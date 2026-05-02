import { Mail, Phone, Github, Linkedin, ExternalLink, Send } from "lucide-react";
import { resumeData } from "../data/resume";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    getValue: (c: typeof resumeData.contact) => c.email,
    getHref: (c: typeof resumeData.contact) => `mailto:${c.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    getValue: (c: typeof resumeData.contact) => c.phone,
    getHref: (c: typeof resumeData.contact) => `tel:${c.phone}`,
  },
  {
    icon: Github,
    label: "GitHub",
    getValue: () => "github.com/TarunRaina",
    getHref: (c: typeof resumeData.contact) => c.github,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    getValue: () => "linkedin.com/in/tarun-raina",
    getHref: (c: typeof resumeData.contact) => c.linkedin,
  },
  {
    icon: ExternalLink,
    label: "LeetCode",
    getValue: () => "leetcode.com/Tarun_Raina",
    getHref: (c: typeof resumeData.contact) => c.leetcode,
  },
];

export default function Contact() {
  const { contact, name } = resumeData;

  return (
    <section id="contact" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Contact</SectionLabel>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Let's Connect
        </h2>
        <p className="text-slate-400 text-base mb-14 max-w-xl">
          Open to new opportunities, collaborations, and interesting conversations. Feel free to reach out.
        </p>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact links */}
          <div className="space-y-4">
            {contactItems.map(({ icon: Icon, label, getValue, getHref }) => (
              <a
                key={label}
                href={getHref(contact)}
                target={label !== "Email" && label !== "Phone" ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-sky-500/40 hover:bg-slate-900/80 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-sky-500/20 transition-colors">
                  <Icon size={17} className="text-sky-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-0.5">{label}</p>
                  <p className="text-slate-200 text-sm font-medium">{getValue(contact)}</p>
                </div>
                <ExternalLink
                  size={14}
                  className="ml-auto text-slate-600 group-hover:text-sky-400 transition-colors"
                />
              </a>
            ))}
          </div>

          {/* CTA card */}
          <div className="flex flex-col justify-center">
            <div className="bg-gradient-to-br from-sky-500/10 to-cyan-500/5 border border-sky-500/20 rounded-xl p-8">
              <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center mb-6">
                <Send size={20} className="text-sky-400" />
              </div>
              <h3 className="text-white text-xl font-bold mb-3">Ready to Build Something?</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                I'm always excited about new challenges in intelligent systems, data engineering, and full-stack development. Let's discuss how we can create something impactful together.
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <Mail size={15} />
                Send a Message
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800">
        <p className="text-slate-600 text-sm text-center">
          &copy; {new Date().getFullYear()} {name}. All rights reserved.
        </p>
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
