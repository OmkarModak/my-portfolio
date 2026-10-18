import { Mic2, Box, Gamepad2 } from "lucide-react";

const interests = [
  {
    icon: Mic2,
    title: "Singing & Vocal Artistry",
    subtitle: "Vocals • Melodies • Recording",
    description:
      "Singing is a core passion of mine. I spend time practicing vocal techniques, exploring melodies, and recording vocals. Music gives me creative focus, discipline, and flow that directly mirrors the craftsmanship of good engineering.",
    details: ["Vocal Control & Dynamics", "Melodic Interpretation", "Studio Vocal Tracking"],
  },
  {
    icon: Box,
    title: "3D Printing & Physical Making",
    subtitle: "CAD Design • Hardware Prototyping",
    description:
      "Bridging digital software with physical hardware. I design functional 3D CAD parts and fabricate physical prototypes, custom enclosures, and mechanical brackets on my 3D printer.",
    details: ["Functional Mechanical Prints", "CAD Modeling", "Printer Calibration & Tuning"],
  },
  {
    icon: Gamepad2,
    title: "Strategic Gaming",
    subtitle: "Systems Thinking • Tactics",
    description:
      "When taking a break from projects, I play tactical and strategy games that challenge long-term resource management, rapid tactical adaptations, and calm decision-making.",
    details: ["Strategic Resource Management", "Pattern Analysis", "Tactical Execution"],
  },
];

export function Hobbies() {
  return (
    <section id="hobbies" className="py-20 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-sky-400 block mb-2">
            Personal Passions
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Music & Making
          </h2>
        </div>

        {/* Interests Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {interests.map((item, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-white/[0.14] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-sky-400 mb-4">
                  <item.icon className="w-5 h-5" />
                </div>

                <h3 className="text-base font-semibold text-white mb-1">
                  {item.title}
                </h3>
                <span className="text-xs text-zinc-500 font-mono block mb-3">
                  {item.subtitle}
                </span>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] space-y-1">
                {item.details.map((detail, dIdx) => (
                  <span
                    key={dIdx}
                    className="block text-[11px] font-mono text-zinc-400"
                  >
                    • {detail}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
