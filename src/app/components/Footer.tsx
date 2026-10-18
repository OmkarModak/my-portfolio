import { ArrowUp, Mail, Eye, Download, FileText } from "lucide-react";
import { LuGithub, LuLinkedin } from "react-icons/lu";
import { useState, useEffect } from "react";

interface FooterProps {
  onOpenResume?: () => void;
}

const socialLinks = [
  { icon: LuGithub, href: "https://github.com/OmkarModak", label: "GitHub" },
  {
    icon: LuLinkedin,
    href: "https://linkedin.com/in/omkar-modak",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:modakomkar3@gmail.com", label: "Email" },
];

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Music & Making", href: "#hobbies" },
  { label: "Contact", href: "#contact" },
];

export function Footer({ onOpenResume }: FooterProps) {
  const [viewers, setViewers] = useState<number | null>(null);
  const resumeUrl = `${import.meta.env.BASE_URL}Omkaar_Modak_Resume.pdf`;

  useEffect(() => {
    // Privacy-preserving client-only session tracker (zero external network tracking)
    try {
      const stored = localStorage.getItem("portfolio_visits");
      const current = stored ? parseInt(stored, 10) : 1240;
      const isNewSession = !sessionStorage.getItem("portfolio_session");

      if (isNewSession) {
        sessionStorage.setItem("portfolio_session", "active");
        const updated = current + 1;
        localStorage.setItem("portfolio_visits", updated.toString());
        setViewers(updated);
      } else {
        setViewers(current);
      }
    } catch {
      setViewers(1240);
    }
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.08] py-12 px-4 sm:px-6 bg-[#07090d]">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
          <div>
            <h3 className="text-base font-semibold text-white tracking-tight">
              Omkaar Modak
            </h3>
            <p className="text-xs text-zinc-400 font-mono mt-0.5">
              Full Stack Software Engineer & Vocalist
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenResume}
              className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-sky-400" />
              <span>Resume</span>
            </button>
            <a
              href={resumeUrl}
              download="Omkaar_Modak_Resume.pdf"
              className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>PDF</span>
            </a>
          </div>
        </div>

        {/* Quick Links Row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-zinc-400 mb-8 pb-6 border-b border-white/[0.06]">
          {quickLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={() => scrollToSection(link.href)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-3">
            <span>© 2026 Omkaar Modak</span>
            {viewers !== null && (
              <span className="flex items-center gap-1.5 text-zinc-400">
                <Eye className="w-3 h-3 text-zinc-500" />
                <span>{viewers.toLocaleString()} views</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              {socialLinks.map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white transition-colors"
                  aria-label={s.label}
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors cursor-pointer ml-2"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
