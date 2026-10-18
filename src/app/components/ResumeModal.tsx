import { motion, AnimatePresence } from "motion/react";
import { X, Download, ExternalLink, FileText, Briefcase, GraduationCap, Code, ShieldCheck, Mail, Phone, MapPin } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const resumeUrl = `${import.meta.env.BASE_URL}Omkaar_Modak_Resume.pdf`;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-[#0c0f16] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/[0.08] bg-white/[0.02] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-sky-400 shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-white truncate">
                  Omkaar Modak — Resume
                </h3>
                <p className="text-[11px] text-zinc-400 font-mono truncate">
                  Full Stack Software Engineer
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={resumeUrl}
                download="Omkaar_Modak_Resume.pdf"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-black font-semibold text-xs hover:bg-zinc-200 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download PDF</span>
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg hover:bg-white/[0.06] text-zinc-400 hover:text-white transition-colors"
                title="Open PDF in new tab"
                aria-label="Open PDF in new tab"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-white/[0.06] text-zinc-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-zinc-300 text-xs sm:text-sm leading-relaxed">
            {/* Header info */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white font-mono">
                  OMKAAR MODAK
                </h2>
                <p className="text-xs text-sky-400 font-mono mt-0.5">
                  Full Stack Software Engineer
                </p>
              </div>
              <div className="flex flex-wrap gap-y-1 gap-x-3 text-xs text-zinc-400 font-mono">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-zinc-500" /> India
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-zinc-500" /> +91-9699068359
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3 h-3 text-zinc-500" /> modakomkar3@gmail.com
                </span>
              </div>
            </div>

            {/* Professional Summary */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
                Summary
              </h4>
              <p className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] text-zinc-300 leading-relaxed font-sans text-xs sm:text-sm">
                Full Stack Software Engineer with <strong>4+ years of experience</strong> in cloud-native application development,
                object-oriented programming (OOP), and secure healthcare infrastructure. Highly skilled in <strong>Python, JavaScript, TypeScript, React, SQL, and AWS</strong>,
                with a proven track record of handling complex system transitions in Agile/Scrum environments. Experienced in mitigating security vulnerabilities,
                managing relational databases with advanced SQL, leading complex debugging and troubleshooting efforts, and delivering scalable web and mobile products backed by Docker, Git, robust unit testing, and CI/CD pipelines.
              </p>
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400">
                Professional Experience
              </h4>

              {/* Luxon */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h5 className="font-semibold text-white text-sm">Full Stack Developer</h5>
                    <p className="text-xs text-zinc-400 font-mono">Luxon Business Processing Services LLP</p>
                  </div>
                  <span className="text-[11px] font-mono text-sky-300">
                    Mar 2026 – Present
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-300 list-disc list-inside marker:text-sky-400 font-sans leading-relaxed">
                  <li>Architected and developed a highly scalable Telemedicine SaaS platform (GoWello) built to support uncapped user growth in an Agile/Scrum environment, serving 5 user portals using Next.js, React, JavaScript, TypeScript, and Django.</li>
                  <li>Implemented secure, multi-tenant authentication using NextAuth and JWTs, leading intensive debugging and troubleshooting efforts to resolve cross-subdomain cookie collisions for unified SSO.</li>
                  <li>Designed scalable Role-Based Access Control (RBAC) and complex data structures within relational databases (PostgreSQL), writing optimized SQL to securely route clinical data and slash query latency from 4 seconds to 250ms.</li>
                  <li>Managed Git repositories and engineered secure CI/CD pipelines incorporating automated testing, deploying containerized Docker applications on AWS ECS Fargate via OIDC tokens, reducing deployment time from manual EC2 uploads to under 5 minutes.</li>
                  <li>Developed robust REST APIs to integrate complex third-party services, including Stripe for multi-party payments, Agora for real-time video, and Semble for EMR synchronization.</li>
                  <li>Hardened application security in preparation for VAPT (Astra compliance), implementing strict CSP, HSTS, and database-level encryption via AWS Secrets Manager.</li>
                  <li>Built background processing workflows for automated consultation reminders using Celery, routing notifications via AWS SNS and Microsoft Graph API, utilizing continuous troubleshooting to ensure delivery.</li>
                  <li>Engineered comprehensive unit testing and end-to-end integration test suites across core clinical pathways, ensuring 99.9% fault-tolerant consultation workflows.</li>
                </ul>
              </div>

              {/* Spintly */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h5 className="font-semibold text-white text-sm">Software Engineer (Application Development - AWS Cloud FullStack)</h5>
                    <p className="text-xs text-zinc-400 font-mono">Spintly India Pvt. Ltd.</p>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-400">
                    Jul 2022 – Feb 2026
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-300 list-disc list-inside marker:text-zinc-500 font-sans leading-relaxed">
                  <li>Designed and developed AWS cloud-native backend services applying Object-Oriented Programming (OOP) in Python and AWS Lambda.</li>
                  <li>Built and maintained REST APIs integrated with Amazon S3 and AWS Cognito, executing unit testing to ensure stable and secure data access.</li>
                  <li>Spearheaded the debugging and troubleshooting of production systems using CloudWatch logs and advanced SQL queries on relational databases to maintain system reliability.</li>
                  <li>Managed CI/CD processes, implementing serverless workflows and background processing using AWS Lambda, Python, Git for version control, and Docker for local environment consistency.</li>
                  <li>Designed and developed a full-stack Android mobile application using Jetpack Compose, integrated with AWS-backed REST APIs.</li>
                </ul>
              </div>
            </div>

            {/* Skills */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
                Technical Skills
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                  <span className="font-medium text-white block mb-0.5">Languages & Core</span>
                  <p className="text-zinc-400">Python, JavaScript, TypeScript, SQL, OOP, Data Structures</p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                  <span className="font-medium text-white block mb-0.5">Frontend & Mobile</span>
                  <p className="text-zinc-400">Next.js (App Router), React, NextAuth.js, Tailwind CSS, Jetpack Compose, Flutter</p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                  <span className="font-medium text-white block mb-0.5">Backend & DBs</span>
                  <p className="text-zinc-400">Django & DRF, REST APIs, PostgreSQL, MySQL, Celery, JWT</p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                  <span className="font-medium text-white block mb-0.5">Cloud & DevOps</span>
                  <p className="text-zinc-400">AWS (ECS Fargate, Lambda, S3, RDS, SNS, SQS, Cognito), Docker, Git, CI/CD</p>
                </div>
              </div>
            </div>

            {/* Education */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
                Education
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                  <div className="flex justify-between items-start mb-0.5">
                    <span className="font-medium text-white">M.Sc. in Information Technology</span>
                    <span className="text-sky-300 font-mono">2020 – 2022</span>
                  </div>
                  <p className="text-zinc-400 text-[11px]">Parvatibai Chowgule College, Goa • CGPA: 8.08</p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                  <div className="flex justify-between items-start mb-0.5">
                    <span className="font-medium text-white">B.Sc. (Hons.) in Computer Science</span>
                    <span className="text-zinc-400 font-mono">2017 – 2020</span>
                  </div>
                  <p className="text-zinc-400 text-[11px]">Government College, Quepem • CGPA: 7.11</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bar */}
          <div className="p-3.5 px-6 border-t border-white/[0.08] bg-white/[0.02] flex justify-between items-center text-xs text-zinc-400 shrink-0">
            <span>Official latest resume</span>
            <a
              href={resumeUrl}
              download="Omkaar_Modak_Resume.pdf"
              className="px-3.5 py-1.5 rounded-lg bg-white text-black font-semibold hover:bg-zinc-200 transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Download PDF
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
