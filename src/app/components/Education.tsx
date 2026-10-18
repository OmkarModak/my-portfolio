import { GraduationCap, MapPin, Calendar } from "lucide-react";

const educationData = [
  {
    degree: "M.Sc. in Information Technology",
    institution: "Parvatibai Chowgule College of Arts & Science",
    location: "Margao, Goa, India",
    period: "2020 – 2022",
    grade: "CGPA: 8.08 / 10",
    areas: [
      "Advanced Database Systems & Query Optimization",
      "Cloud Infrastructure & Distributed Architectures",
      "Software Engineering & Agile Frameworks",
      "Object-Oriented Design & System Modeling",
    ],
  },
  {
    degree: "B.Sc. (Hons.) in Computer Science",
    institution: "Government College of Arts, Science & Commerce",
    location: "Quepem, Goa, India",
    period: "2017 – 2020",
    grade: "CGPA: 7.11 / 10",
    areas: [
      "Data Structures, Algorithms & Problem Solving",
      "Operating Systems & Computer Networking",
      "Relational Database Systems (SQL)",
      "Foundational Programming in Python & C/C++",
    ],
  },
];

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-sky-400 block mb-2">
            Academic Background
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Education
          </h2>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-white/[0.14] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-sky-400">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono text-sky-300 bg-sky-500/10 border border-sky-500/20">
                    {edu.grade}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white font-mono mb-1">
                  {edu.degree}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mb-2 font-medium">
                  {edu.institution}
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 font-mono mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-zinc-500" /> {edu.location}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-zinc-500" /> {edu.period}
                  </span>
                </div>

                <div className="space-y-1 text-xs text-zinc-400 font-sans">
                  {edu.areas.map((area, aIdx) => (
                    <div key={aIdx} className="flex items-center gap-2">
                      <span className="text-zinc-600 text-[10px]">▹</span>
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
