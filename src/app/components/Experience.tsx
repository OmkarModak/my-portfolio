import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  description: string;
  bullets: string[];
  skills: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "Luxon Business Processing Services LLP",
    period: "Mar 2026 – Present",
    location: "Pune, India",
    type: "Full-time",
    description:
      "Leading full-stack engineering for GoWello, a telemedicine SaaS ecosystem providing clinical consultation, appointment scheduling, and EMR records across 5 dedicated web portals.",
    bullets: [
      "Architected the GoWello telemedicine platform serving 5 user portals (Patients, Doctors, Clinics, Admins, SuperAdmins) using Next.js (App Router), React, TypeScript, and Django.",
      "Optimized complex PostgreSQL queries and normalized relational schemas for clinical workflows, slashing data query response times from 4 seconds to 250ms.",
      "Implemented multi-tenant authentication and single sign-on (SSO) with NextAuth and JWTs, resolving cross-subdomain cookie collisions.",
      "Built CI/CD pipelines deploying containerized Docker applications to AWS ECS Fargate via GitHub Actions OIDC tokens, reducing manual EC2 uploads to automated deploys under 5 minutes.",
      "Developed REST APIs to integrate Stripe for multi-party payments, Agora for real-time video consultations, and Semble for electronic medical records (EMR).",
      "Hardened security for Astra VAPT compliance, implementing strict CSP, HSTS, and database-level secret encryption using AWS Secrets Manager.",
      "Engineered automated consultation reminder workflows with Celery background workers, routing notifications via AWS SNS and Microsoft Graph API.",
      "Implemented comprehensive unit and integration testing suites to guarantee 99.9% reliable consultation lifecycles.",
    ],
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Django & DRF",
      "PostgreSQL",
      "AWS ECS Fargate",
      "Docker",
      "Stripe",
      "Agora",
      "Semble EMR",
      "Celery",
      "NextAuth",
    ],
  },
  {
    role: "Software Engineer (Application Development - AWS Cloud FullStack)",
    company: "Spintly India Pvt. Ltd.",
    period: "Jul 2022 – Feb 2026",
    location: "Goa, India",
    type: "Full-time",
    description:
      "Engineered AWS serverless microservices, REST APIs, and native Android applications for enterprise smart access control and IoT devices.",
    bullets: [
      "Designed and developed AWS cloud-native backend services using Object-Oriented Programming (OOP) in Python and AWS Lambda.",
      "Built and maintained REST APIs integrated with Amazon S3 and AWS Cognito for authentication and secure media storage.",
      "Maintained 99.9% production system reliability by investigating CloudWatch diagnostic logs and tuning relational database queries.",
      "Managed CI/CD deployment workflows and background jobs with Docker, Git, and Python scripts.",
      "Designed and delivered a native Android mobile application using Jetpack Compose and Kotlin, integrated with AWS-backed REST APIs.",
    ],
    skills: [
      "Python",
      "AWS Lambda",
      "Amazon S3",
      "AWS Cognito",
      "PostgreSQL",
      "Jetpack Compose",
      "Kotlin",
      "Docker",
      "CloudWatch",
      "REST APIs",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-sky-400 block mb-2">
            Work History
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Professional Experience
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-white/[0.14] transition-colors"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-4 border-b border-white/[0.06]">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white font-mono">
                    {exp.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400 font-mono mt-1">
                    <span className="text-zinc-200 font-medium">{exp.company}</span>
                    <span>•</span>
                    <span>{exp.location}</span>
                    <span>•</span>
                    <span className="text-zinc-400">{exp.type}</span>
                  </div>
                </div>

                <div className="self-start sm:self-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-sky-300">
                    <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                    {exp.period}
                  </span>
                </div>
              </div>

              {/* Context Summary */}
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-5 font-sans">
                {exp.description}
              </p>

              {/* Bullet Points */}
              <ul className="space-y-2.5 mb-6 text-xs sm:text-sm text-zinc-300 font-sans">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="text-sky-400 font-mono text-xs mt-1 shrink-0">▹</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Skills Footer */}
              <div className="pt-4 border-t border-white/[0.06]">
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {exp.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-zinc-400"
                    >
                      {skill}
                    </span>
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
