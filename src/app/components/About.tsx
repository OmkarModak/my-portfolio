import { Database, Cloud, ShieldCheck, Smartphone, Terminal, Mic2, Wrench } from "lucide-react";

export function About() {
  const pillars = [
    {
      icon: Database,
      title: "Backend & Database Tuning",
      description:
        "Designing normalized schemas and writing optimized SQL in PostgreSQL. Slashed clinical data query latency from 4,000ms to 250ms on GoWello, and built asynchronous task pipelines with Celery.",
    },
    {
      icon: Cloud,
      title: "Cloud Infrastructure & CI/CD",
      description:
        "Deploying containerized Docker workloads onto AWS ECS Fargate. Replaced manual EC2 uploads with automated GitHub Actions OIDC pipelines that ship in under 5 minutes.",
    },
    {
      icon: ShieldCheck,
      title: "Security & VAPT Compliance",
      description:
        "Implementing multi-tenant authentication with NextAuth and JWTs, resolving cross-subdomain cookie issues. Hardened applications for Astra VAPT compliance with strict CSP, HSTS, and AWS Secrets Manager.",
    },
    {
      icon: Smartphone,
      title: "Full Stack & Native Mobile",
      description:
        "Building responsive frontends with Next.js (App Router), React, and Tailwind CSS, alongside native Android mobile applications using Kotlin and Jetpack Compose.",
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-sky-400 block mb-2">
            About Me
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Engineering with care, scale, and craftsmanship.
          </h2>
        </div>

        {/* Narrative */}
        <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed mb-12">
          <p>
            I am a <strong>Full Stack Software Engineer and Vocalist</strong> based in India. For the past 4+ years, I have worked across the stack building cloud-native applications, reliable APIs, and user-facing mobile apps.
          </p>
          <p>
            At <span className="text-white font-medium">Luxon</span>, I architect the <strong>GoWello Telemedicine SaaS platform</strong>, connecting doctors, patients, and clinics across 5 dedicated web portals. My day-to-day involves writing clean Python/Django APIs, optimizing PostgreSQL query plans, handling Stripe multi-party billing, and managing AWS container deployments.
          </p>
          <p>
            Before Luxon, I spent nearly 4 years at <span className="text-white font-medium">Spintly</span> growing from an intern to a full-stack engineer. There, I engineered serverless AWS Lambda backends, REST APIs, and native Android apps in Jetpack Compose for enterprise IoT access control systems.
          </p>
          <p className="text-zinc-400 text-sm border-l-2 border-sky-400/50 pl-4 py-1 italic">
            When I'm away from code, you'll find me singing, recording vocal tracks, or designing 3D printed mechanical prototypes on my printer.
          </p>
        </div>

        {/* Focus Areas Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-white/[0.14] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-sky-400 mb-4">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
