import { useState } from "react";
import { MessageSquare, Send, Mail } from "lucide-react";
import { COMPANY_INFO, SOCIAL_LINKS } from "../data/siteData";
import logo from "../assets/logo.png";

const STEPS = [
  { num: "01", title: "Discovery", desc: "We map out your goals, features and best tech stack." },
  { num: "02", title: "Design", desc: "Clean wireframes and modern UI tailored to your brand." },
  { num: "03", title: "Build", desc: "Agile development with regular progress previews." },
  { num: "04", title: "Launch", desc: "Deployment, speed optimization and handover." },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    projectType: "Website / App",
    details: "",
  });

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const message = `Hi ${COMPANY_INFO.name}! My name is ${formData.name || "a prospective client"}. I'm interested in a ${formData.projectType}. Details: ${formData.details}`;
    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* 4-Step Process */}
      <section id="process" className="border-t border-slate-800/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-sm font-semibold uppercase tracking-wider text-sky-400">
              How We Work 
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white">From Idea to Launch</h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-slate-800 bg-slate-900/40 p-6"
              >
                <span className="font-mono text-sm font-bold text-sky-400">{step.num}</span>
                <h3 className="mt-2 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Quote Section */}
      <section id="contact" className="border-t border-slate-800/80 bg-slate-950/70 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-sm font-semibold uppercase tracking-wider text-sky-400">
                Start a Project
              </p>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                Let’s Build Your Next Website, App or Bot
              </h2>
              <p className="mt-4 text-slate-300">
                Tell us what you are planning. Send a quick message directly to our WhatsApp or email and we will respond with a clear timeline and quote.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-300 transition hover:bg-emerald-500/20"
                >
                  <MessageSquare className="h-5 w-5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-white">Direct WhatsApp Chat</div>
                    <div className="text-xs text-emerald-300">Fastest response for project inquiries</div>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-slate-300 transition hover:border-sky-500/40"
                >
                  <Mail className="h-5 w-5 shrink-0 text-sky-400" />
                  <div>
                    <div className="text-sm font-semibold text-white">Email Us</div>
                    <div className="text-xs text-slate-400">{COMPANY_INFO.email}</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Instant Project Brief Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleWhatsAppSubmit}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-300">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Mike Kimani"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300">Solution Needed</label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none"
                    >
                      <option>Website</option>
                      <option>E-Commerce Store</option>
                      <option>Application</option>
                      <option>System</option>
                      <option>Telegram Bot</option>
                      <option>EA Bot</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-slate-300">Project Summary</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your project in detail..."
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
                >
                  Send Inquiry via WhatsApp
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Contained Logo Glow */}
      <footer className="border-t border-slate-800/80 py-10 text-center text-sm text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4">
          <a href="#" aria-label={COMPANY_INFO.name} className="relative mb-4 inline-block">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 scale-110 rounded-full bg-sky-500/20 blur-xl animate-pulse"
            />
            <img
              src={logo}
              alt={COMPANY_INFO.name}
              className="relative z-10 h-14 w-auto object-contain drop-shadow-[0_0_12px_rgba(56,189,248,0.3)]"
            />
          </a>
          <nav aria-label="Social media" className="mb-4 flex flex-wrap justify-center gap-6">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p>© {new Date().getFullYear()} All rights reserved. Made by KuiTech Solutions</p>
        </div>
      </footer>
    </>
  );
}
