import { useState, useRef, useEffect } from "react";
import { Mail, Phone, MapPin, Copy, Check, Send, AlertCircle, CheckCircle2, ShieldCheck } from "lucide-react";
import { LuGithub, LuLinkedin } from "react-icons/lu";
import emailjs from "@emailjs/browser";

const BLOCKED_DOMAINS = [
  "example.com",
  "example.org",
  "example.net",
  "test.com",
  "sample.com",
  "mailinator.com",
  "tempmail.com",
  "guerrillamail.com",
  "10minutemail.com",
  "throwawaymail.com",
  "spam.com",
  "fake.com",
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Anti-bot Honeypot field (hidden from real users, bots blindly fill it)
  const [honeypot, setHoneypot] = useState("");

  // Anti-bot dynamic math challenge
  const [mathProblem, setMathProblem] = useState({ a: 3, b: 4, answer: 7 });
  const [userMathAnswer, setUserMathAnswer] = useState("");

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  // Time-based bot detection: bots submit forms in under 2 seconds
  const mountTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    mountTimeRef.current = Date.now();
    // Generate simple random math question on mount
    const num1 = Math.floor(Math.random() * 8) + 2;
    const num2 = Math.floor(Math.random() * 7) + 1;
    setMathProblem({ a: num1, b: num2, answer: num1 + num2 });
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("modakomkar3@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Honeypot check: If bot filled the invisible field, silently reject
    if (honeypot.trim().length > 0) {
      console.warn("Bot detected via honeypot trap.");
      setStatusMessage({
        type: "success",
        text: "Message sent successfully. I'll get back to you shortly.",
      });
      setFormData({ name: "", email: "", message: "" });
      return;
    }

    // 2. Velocity check: Form submitted faster than a human can type (under 2.5 seconds)
    const timeElapsed = Date.now() - mountTimeRef.current;
    if (timeElapsed < 2500) {
      setStatusMessage({
        type: "error",
        text: "Submission was too fast. Please take your time to fill the form.",
      });
      return;
    }

    // 3. Rate limiting check: 1 message per 60 seconds per device
    const lastSubmit = localStorage.getItem("last_msg_submit");
    if (lastSubmit && Date.now() - parseInt(lastSubmit, 10) < 60000) {
      setStatusMessage({
        type: "error",
        text: "Please wait a minute before sending another message.",
      });
      return;
    }

    const sanitizedName = formData.name.trim();
    const sanitizedEmail = formData.email.trim().toLowerCase();
    const sanitizedMessage = formData.message.trim();

    if (!sanitizedName || !sanitizedEmail || !sanitizedMessage) {
      setStatusMessage({
        type: "error",
        text: "Please complete all fields with valid information.",
      });
      return;
    }

    // 4. Email syntax check & blocked fake domains (e.g. example.com)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(sanitizedEmail)) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid, working email address.",
      });
      return;
    }

    const emailDomain = sanitizedEmail.split("@")[1];
    if (BLOCKED_DOMAINS.includes(emailDomain) || emailDomain.endsWith(".example")) {
      setStatusMessage({
        type: "error",
        text: "Please provide a real email domain (example.com and disposable domains are blocked).",
      });
      return;
    }

    // 5. Human verification math challenge
    if (parseInt(userMathAnswer.trim(), 10) !== mathProblem.answer) {
      setStatusMessage({
        type: "error",
        text: `Incorrect verification answer. What is ${mathProblem.a} + ${mathProblem.b}?`,
      });
      return;
    }

    if (sanitizedName.length > 80 || sanitizedEmail.length > 100 || sanitizedMessage.length > 2000) {
      setStatusMessage({
        type: "error",
        text: "Message exceeds allowed character limits.",
      });
      return;
    }

    setLoading(true);
    setStatusMessage(null);

    emailjs
      .send(
        "service_d52h21i",
        "template_966hk4t",
        {
          user_name: sanitizedName,
          user_email: sanitizedEmail,
          message: sanitizedMessage,
        },
        "eoiKuk7Cjrpv4IEvp",
      )
      .then(
        () => {
          setLoading(false);
          localStorage.setItem("last_msg_submit", Date.now().toString());
          setStatusMessage({
            type: "success",
            text: "Message sent successfully! I will respond within 24 hours.",
          });
          setFormData({ name: "", email: "", message: "" });
          setUserMathAnswer("");
          // Generate new math problem
          const n1 = Math.floor(Math.random() * 8) + 2;
          const n2 = Math.floor(Math.random() * 7) + 1;
          setMathProblem({ a: n1, b: n2, answer: n1 + n2 });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          setStatusMessage({
            type: "error",
            text: "Direct submission failed. Feel free to reach out directly at modakomkar3@gmail.com",
          });
        },
      );
  };

  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: "modakomkar3@gmail.com",
      href: "mailto:modakomkar3@gmail.com",
      copyable: true,
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91-9699068359",
      href: "tel:+919699068359",
      copyable: false,
    },
    {
      icon: LuLinkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/omkar-modak",
      href: "https://linkedin.com/in/omkar-modak",
      copyable: false,
    },
    {
      icon: LuGithub,
      label: "GitHub",
      value: "github.com/OmkarModak",
      href: "https://github.com/OmkarModak",
      copyable: false,
    },
    {
      icon: MapPin,
      label: "Location",
      value: "India (Open to Remote & Relocation)",
      href: null,
      copyable: false,
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-sky-400 block mb-2">
            Contact
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Get in Touch
          </h2>
          <p className="text-sm text-zinc-400 mt-2 font-sans">
            Have an engineering role or project in mind? Fill out the form below or contact me directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Form with Anti-Bot Armor */}
          <div className="md:col-span-7 p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.07]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-white">
                Send a Message
              </h3>
              <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Spam Protected
              </span>
            </div>

            {statusMessage && (
              <div
                className={`p-3.5 rounded-xl mb-4 text-xs font-mono flex items-center gap-2 ${
                  statusMessage.type === "success"
                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
                    : "bg-red-500/10 border border-red-500/20 text-red-300"
                }`}
              >
                {statusMessage.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Invisible Honeypot Trap - Bots fill this in, real users never see it */}
              <div
                style={{
                  display: "none",
                  position: "absolute",
                  left: "-9999px",
                  visibility: "hidden",
                }}
                aria-hidden="true"
              >
                <label htmlFor="company_website_hp">Leave this empty</label>
                <input
                  type="text"
                  id="company_website_hp"
                  name="company_website_hp"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div>
                <label htmlFor="name" className="block text-xs font-mono text-zinc-400 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  maxLength={80}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-sky-400 focus:outline-none text-base sm:text-sm text-white placeholder:text-zinc-600 transition-colors"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-mono text-zinc-400 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  maxLength={100}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-sky-400 focus:outline-none text-base sm:text-sm text-white placeholder:text-zinc-600 transition-colors"
                  placeholder="your.email@company.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-zinc-400 mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  maxLength={2000}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-sky-400 focus:outline-none text-base sm:text-sm text-white placeholder:text-zinc-600 transition-colors resize-none"
                  placeholder="Tell me about your team or project..."
                  required
                />
              </div>

              {/* Human Math Verification Field */}
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <label htmlFor="mathCheck" className="text-xs font-mono text-zinc-300">
                  Human verification: <span className="text-sky-400 font-bold">{mathProblem.a} + {mathProblem.b} = ?</span>
                </label>
                <input
                  type="number"
                  id="mathCheck"
                  value={userMathAnswer}
                  onChange={(e) => setUserMathAnswer(e.target.value)}
                  placeholder="Answer"
                  className="w-24 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white text-center focus:border-sky-400 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-white text-black font-semibold text-xs sm:text-sm hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Direct Details */}
          <div className="md:col-span-5 space-y-3">
            {contactLinks.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.07] flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-sky-400 shrink-0">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-zinc-500 block">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-zinc-200 hover:text-white transition-colors truncate block"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-xs font-mono text-zinc-200 truncate block">
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>

                {item.copyable && (
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-md hover:bg-white/[0.06] text-zinc-400 hover:text-white transition-colors cursor-pointer shrink-0"
                    title="Copy Email"
                    aria-label="Copy Email"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
