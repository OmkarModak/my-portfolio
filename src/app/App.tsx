import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Hobbies } from "./components/Hobbies";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ResumeModal } from "./components/ResumeModal";
import { Toaster } from "react-hot-toast";

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen relative bg-[#090b10] text-[#f1f3f7] selection:bg-sky-500/20 selection:text-white">
      <Toaster position="top-right" toastOptions={{ style: { background: "#12161f", color: "#fff", border: "1px solid rgba(255,255,255,0.1)" } }} />

      {/* Subtle top ambient light - tasteful, quiet, non-distracting */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle 800px at 50% -100px, rgba(56, 189, 248, 0.06), transparent 70%)",
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navigation onOpenResume={() => setIsResumeOpen(true)} />
        <main className="flex-1">
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Hobbies />
          <Contact />
        </main>
        <Footer onOpenResume={() => setIsResumeOpen(true)} />
      </div>

      {/* Interactive Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
