import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface Project {
  title: string;
  category: "Healthcare SaaS" | "Cloud & Backend" | "Mobile & IoT";
  subtitle: string;
  description: string;
  highlights: string[];
  tech: string[];
}

const projects: Project[] = [
  {
    title: "GoWello Healthcare SaaS & Mobile Platform",
    category: "Healthcare SaaS",
    subtitle: "Telemedicine Platform with 5 User Portals",
    description:
      "A multi-tenant healthcare infrastructure designed to support clinical consultations, medical billing, and EMR records. Serves distinct portals for Patients, Doctors, Clinics, Admins, and SuperAdmins.",
    highlights: [
      "Slashing PostgreSQL clinical query latency from 4s to 250ms via query plan optimization",
      "Unified SSO across subdomains with NextAuth and secure JWT session management",
      "Multi-party Stripe payments, Agora WebRTC video consultations, and Semble EMR sync",
      "Containerized Docker deployments to AWS ECS Fargate via GitHub Actions OIDC in < 5 mins",
      "Astra VAPT compliance with strict Content Security Policy, HSTS, and database secret encryption",
    ],
    tech: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "Django & DRF",
      "PostgreSQL",
      "AWS ECS Fargate",
      "Docker",
      "Stripe",
      "Agora",
      "Semble",
      "Celery",
    ],
  },
  {
    title: "Field Diagnostic & Support Mobile Application",
    category: "Mobile & IoT",
    subtitle: "Native Android App for IoT Device Fleets",
    description:
      "A native Android application built with Jetpack Compose for field engineers and support teams to configure, troubleshoot, and onboard IoT smart access control controllers.",
    highlights: [
      "Reactive declarative UI built with Jetpack Compose and Kotlin coroutines",
      "Direct integration with AWS Lambda REST APIs and Amazon Cognito authentication",
      "Reduced support ticket turnaround by automating device telemetry diagnostics",
    ],
    tech: ["Jetpack Compose", "Kotlin", "AWS Lambda", "Amazon S3", "AWS Cognito", "REST APIs"],
  },
  {
    title: "Enterprise Asset Management Platform",
    category: "Cloud & Backend",
    subtitle: "Internal Hardware & Inventory Tracking Suite",
    description:
      "Full-stack asset tracking system with role-based access control, inventory allocation, and automated audit logging for internal IT and enterprise hardware.",
    highlights: [
      "Reduced enterprise asset tracking turnaround time by 80% for 200+ users",
      "Role-Based Access Control (RBAC) protecting sensitive internal hardware data",
      "Optimized PostgreSQL schema indexing for rapid asset barcode lookups",
    ],
    tech: ["Django", "Python", "PostgreSQL", "AWS Cognito", "REST APIs"],
  },
  {
    title: "AWS Cloud FullStack & Serverless Microservices",
    category: "Cloud & Backend",
    subtitle: "Event-Driven Serverless Architecture",
    description:
      "Cloud-native backend services handling asynchronous event processing, telemetry logging, and background workflows with 99.9% uptime.",
    highlights: [
      "Processes 50k+ daily events with sub-second execution using AWS Lambda",
      "CloudWatch diagnostic monitoring and automated threshold alerting",
      "Docker containerized local environments for deterministic test execution",
    ],
    tech: ["AWS Lambda", "Python", "Amazon S3", "PostgreSQL", "CloudWatch", "Docker"],
  },
  {
    title: "IoT Fleet Diagnostics & Telemetry Dashboard",
    category: "Mobile & IoT",
    subtitle: "Real-time Access Controller Monitor",
    description:
      "Centralized monitoring and diagnostic dashboard for IoT access controllers, visualizing live device telemetry, firmware updates, and automated failure detection.",
    highlights: [
      "Cut customer support escalation tickets by 35% across 10k+ monitored devices",
      "Interactive telemetry graphs and filterable real-time device logs",
    ],
    tech: ["Python", "Chalice", "PostgreSQL", "REST APIs", "Chart.js"],
  },
  {
    title: "Automated MIS Reporting & Data Pipeline Suite",
    category: "Cloud & Backend",
    subtitle: "Automated Data Ingestion & Notifications",
    description:
      "Python data automation suite that runs scheduled batch pipelines, compiles business intelligence reports, and synchronizes notifications via AWS SNS and Microsoft Graph API.",
    highlights: [
      "Automated 15+ business-critical weekly reports, saving 20+ manual hours per week",
      "Cron-based ETL pipeline with Pandas and relational PostgreSQL queries",
    ],
    tech: ["Python", "Pandas", "PostgreSQL", "AWS SNS", "Microsoft Graph API"],
  },
];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Healthcare SaaS", "Cloud & Backend", "Mobile & IoT"];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-sky-400 block mb-2">
              Portfolio
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Featured Work
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-white text-black font-semibold"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects List */}
        <div className="space-y-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.title}
              className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-white/[0.14] transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono text-sky-400">
                  {project.category}
                </span>
                <span className="text-xs text-zinc-500 font-mono">
                  {project.subtitle}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                {project.title}
              </h3>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans mb-4">
                {project.description}
              </p>

              {/* Highlights */}
              <div className="space-y-1.5 mb-5 text-xs text-zinc-400 font-sans">
                {project.highlights.map((item, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2">
                    <span className="text-sky-400/80 font-mono text-xs shrink-0 mt-0.5">▹</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Tech Badges */}
              <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                {project.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-zinc-400"
                  >
                    {t}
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
