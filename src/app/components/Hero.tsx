import { ArrowRight, Download, Eye, MapPin, Briefcase, Mic2 } from "lucide-react";
import { FaPython, FaReact, FaAws, FaDocker } from "react-icons/fa";
import { SiDjango, SiNextdotjs, SiTypescript, SiPostgresql, SiTailwindcss } from "react-icons/si";

interface HeroProps {
  onOpenResume?: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const resumeUrl = `${import.meta.env.BASE_URL}Omkaar_Modak_Resume.pdf`;

  const highlights = [
    { label: "Production Experience", value: "4+ Years" },
    { label: "Query Optimization", value: "4s → 250ms" },
    { label: "AWS ECS Releases", value: "< 5 Mins" },
    { label: "Telemedicine SaaS", value: "5 Live Portals" },
  ];

  const technologies = [
    { icon: FaPython, name: "Python" },
    { icon: SiDjango, name: "Django & DRF" },
    { icon: SiNextdotjs, name: "Next.js" },
    { icon: FaReact, name: "React" },
    { icon: SiTypescript, name: "TypeScript" },
    { icon: FaAws, name: "AWS Cloud" },
    { icon: SiPostgresql, name: "PostgreSQL" },
    { icon: FaDocker, name: "Docker" },
    { icon: SiTailwindcss, name: "Tailwind CSS" },
  ];

  return (
    <section className="min-h-[85vh] flex items-center justify-center relative px-4 sm:px-6 pt-24 sm:pt-32 pb-16">
      <div className="max-w-4xl mx-auto w-full">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <span className="text-xs text-zinc-300 font-mono">
            Available for full-time engineering roles
          </span>
        </div>

        {/* Headline */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs sm:text-sm font-mono text-sky-400 tracking-wide uppercase">
              Full Stack Software Engineer
            </span>
            <span className="text-zinc-600">•</span>
            <span className="text-xs sm:text-sm font-mono text-zinc-400 flex items-center gap-1">
              <Mic2 className="w-3.5 h-3.5 text-rose-400" /> Vocalist
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-5 leading-[1.1]">
            Omkaar Modak
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 leading-relaxed font-sans max-w-2xl">
            I build reliable web platforms, distributed backend services, and native mobile apps. Currently at{" "}
            <span className="text-white font-medium">Luxon</span> developing the{" "}
            <span className="text-white font-medium">GoWello</span> telemedicine platform. Previously built AWS cloud services and Android apps at{" "}
            <span className="text-white font-medium">Spintly</span>.
          </p>
        </div>

        {/* Location & Status Chips */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400 font-mono mb-8">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-zinc-500" /> India (Remote & Relocation)
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-zinc-500" /> 4+ Years Experience
          </span>
          <span>•</span>
          <span>Python • TypeScript • React • AWS</span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-14">
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-5 py-3 rounded-xl bg-white text-black font-semibold text-xs sm:text-sm hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>View Featured Work</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenResume}
            className="px-5 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.07] text-white text-xs sm:text-sm font-mono transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Eye className="w-4 h-4 text-sky-400" />
            <span>Preview Resume</span>
          </button>

          <a
            href={resumeUrl}
            download="Omkaar_Modak_Resume.pdf"
            className="px-5 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.07] text-zinc-300 hover:text-white text-xs sm:text-sm font-mono transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4 text-zinc-400" />
            <span>Download PDF</span>
          </a>
        </div>

        {/* High-level Verified Impact Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/[0.08] pt-8 mb-10">
          {highlights.map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <div className="text-lg sm:text-xl font-bold font-mono text-white mb-0.5">
                {item.value}
              </div>
              <div className="text-[11px] text-zinc-400 font-mono">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Technologies List */}
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 block mb-3">
            Primary Technologies
          </span>
          <div className="flex flex-wrap gap-2">
            {technologies.map((t, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] text-xs font-mono text-zinc-300"
              >
                <t.icon className="w-3.5 h-3.5 text-zinc-400" />
                {t.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
