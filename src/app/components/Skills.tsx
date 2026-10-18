import { Code2, Server, Cloud, Smartphone, Shield, Puzzle } from "lucide-react";

interface SkillGroup {
  title: string;
  icon: any;
  items: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "Languages & Core",
    icon: Code2,
    items: [
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL (PostgreSQL / MySQL)",
      "Object-Oriented Programming (OOP)",
      "Data Structures & Architecture",
    ],
  },
  {
    title: "Backend & Systems",
    icon: Server,
    items: [
      "Django & Django REST Framework",
      "RESTful API Design",
      "Relational Databases (PostgreSQL, MySQL)",
      "Celery Task Queues",
      "JWT & Multi-Tenant Authentication",
      "Microservices Architecture",
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    items: [
      "AWS (ECS Fargate, Lambda, S3, RDS)",
      "AWS SNS, SQS & Cognito",
      "Docker Containerization",
      "CI/CD via GitHub Actions (OIDC)",
      "Automated Unit & Integration Testing",
      "CloudWatch Diagnostic Monitoring",
    ],
  },
  {
    title: "Frontend & Mobile",
    icon: Smartphone,
    items: [
      "Next.js (App Router)",
      "React",
      "NextAuth.js",
      "Tailwind CSS",
      "Android (Jetpack Compose)",
      "Flutter",
    ],
  },
  {
    title: "Security & Compliance",
    icon: Shield,
    items: [
      "VAPT Mitigation (Astra Compliance)",
      "Content Security Policy (CSP)",
      "HTTP Strict Transport Security (HSTS)",
      "Database Secret Encryption",
      "Role-Based Access Control (RBAC)",
      "GDPR & DTAC Security Awareness",
    ],
  },
  {
    title: "Third-Party Integrations",
    icon: Puzzle,
    items: [
      "Stripe (Multi-Party Payment Processing)",
      "Agora (Real-Time WebRTC Video Consultations)",
      "Semble (EMR Healthcare Sync)",
      "Microsoft Graph API",
      "AWS SNS SMS & Push Notifications",
      "RESTful Third-Party Webhooks",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-sky-400 block mb-2">
            Technical Skills
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Tools & Technologies
          </h2>
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-white/[0.14] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-3.5">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-sky-400 shrink-0">
                    <group.icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-white font-mono">
                    {group.title}
                  </h3>
                </div>

                <ul className="space-y-1.5">
                  {group.items.map((item, iIdx) => (
                    <li
                      key={iIdx}
                      className="text-xs text-zinc-300 font-sans flex items-center gap-2"
                    >
                      <span className="text-zinc-600 font-mono text-[10px]">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
