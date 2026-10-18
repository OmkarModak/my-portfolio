import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Menu, X, FileText, ArrowRight, User, Briefcase, Code, GraduationCap, Mic2, Mail } from "lucide-react";

interface NavigationProps {
  onOpenResume?: () => void;
}

const navItems = [
  { label: "About", href: "#about", icon: User },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Projects", href: "#projects", icon: Code },
  { label: "Skills", href: "#skills", icon: Code },
  { label: "Education", href: "#education", icon: GraduationCap },
  { label: "Music & Making", href: "#hobbies", icon: Mic2 },
  { label: "Contact", href: "#contact", icon: Mail },
];

export function Navigation({ onOpenResume }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
          isScrolled
            ? "bg-[#090b10]/85 backdrop-blur-md border-b border-white/[0.08] py-2.5 sm:py-3 shadow-sm"
            : "bg-transparent py-4 sm:py-6"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2.5 cursor-pointer text-left group"
            >
              <div className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/[0.1] flex items-center justify-center font-mono font-bold text-xs text-white group-hover:border-sky-400/50 transition-colors">
                OM
              </div>
              <div>
                <span className="text-sm font-semibold text-white tracking-tight group-hover:text-sky-300 transition-colors block">
                  Omkaar Modak
                </span>
                <span className="text-[11px] text-zinc-400 font-mono hidden sm:block">
                  Engineer & Vocalist
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.07] px-3 py-1 rounded-full">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="px-3 py-1 text-xs text-zinc-300 hover:text-white hover:bg-white/[0.06] rounded-full transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-white/[0.04] border border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.07] text-xs font-mono text-zinc-200 transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-sky-400" />
                <span>Resume</span>
              </button>

              <button
                onClick={() => scrollToSection("#contact")}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-500 text-black font-semibold text-xs hover:bg-sky-400 transition-colors cursor-pointer"
              >
                <span>Contact</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-white/[0.04] border border-white/[0.1] text-zinc-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="fixed top-16 left-3 right-3 z-50 lg:hidden bg-[#10141d] border border-white/[0.1] rounded-2xl shadow-xl p-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs text-zinc-300 hover:text-white hover:bg-white/[0.05] rounded-xl transition-colors text-left"
                  >
                    <item.icon className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="pt-3 mt-2 border-t border-white/[0.08] flex flex-col gap-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenResume?.();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.1] text-xs font-mono text-zinc-200"
                >
                  <FileText className="w-4 h-4 text-sky-400" /> View Full Resume
                </button>
                <button
                  onClick={() => scrollToSection("#contact")}
                  className="w-full text-center px-4 py-2.5 bg-sky-500 text-black font-semibold text-xs rounded-xl"
                >
                  Get in Touch
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
