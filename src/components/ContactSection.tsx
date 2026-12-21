import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Opens the visitor's default mail client with pre-filled details as an instant zero-backend fallback.
    // To send silently via API, connect Formspree/EmailJS/Web3Forms endpoint here.
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      form.subject || 'Portfolio Inquiry'
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`;
    window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-12">
        <span className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-400">
          06 // ESTABLISH CONNECTION
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          LET&apos;S BUILD SOMETHING <span className="text-gradient-neon">INNOVATIVE</span>
        </h2>
      </div>

      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Contact Nodes with Animated Electronic Signals */}
        <div className="relative space-y-4 lg:col-span-5">
          {/* Animated Signal Bus SVG */}
          <svg
            className="pointer-events-none absolute -left-3 top-6 bottom-6 hidden h-[calc(100%-3rem)] w-6 sm:block"
            viewBox="0 0 24 320"
            preserveAspectRatio="none"
          >
            <line x1="12" y1="0" x2="12" y2="320" stroke="rgba(168,85,247,0.3)" strokeWidth="2" />
            <motion.circle
              cx="12"
              cy="10"
              r="4"
              fill="#38bdf8"
              animate={{ y: [0, 300, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>

          {/* Email Node */}
          <div className="glass-panel glass-panel-hover rounded-2xl p-5 sm:ml-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Email Signal
                  </span>
                  <p className="font-mono text-sm text-white break-all">{PERSONAL_INFO.email}</p>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="rounded-lg border border-purple-500/30 bg-purple-950/50 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
              >
                {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* LinkedIn Node */}
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel glass-panel-hover block rounded-2xl p-5 sm:ml-4"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/35 bg-purple-500/10 text-purple-300">
                <Linkedin className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  LinkedIn Network
                </span>
                <p className="font-mono text-sm text-white">Sriharinivas Ravichandran</p>
              </div>
            </div>
          </a>

          {/* GitHub Node */}
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel glass-panel-hover block rounded-2xl p-5 sm:ml-4"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-pink-400/35 bg-pink-500/10 text-pink-300">
                <Github className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  GitHub Repository
                </span>
                <p className="font-mono text-sm text-white">@srihari-0301</p>
              </div>
            </div>
          </a>

          {/* Location Node */}
          <div className="glass-panel rounded-2xl p-5 sm:ml-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Base Location
                </span>
                <p className="font-mono text-sm text-white">{PERSONAL_INFO.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-300">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-purple-500/30 bg-[#05030d]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-purple-500/30 bg-[#05030d]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-300">
                Subject
              </label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Collaboration / Semiconductor / Embedded Systems"
                className="w-full rounded-xl border border-purple-500/30 bg-[#05030d]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-300">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your idea, project, or opportunity..."
                className="w-full rounded-xl border border-purple-500/30 bg-[#05030d]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-cyan-500 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[0_0_24px_rgba(168,85,247,0.4)] transition hover:shadow-[0_0_32px_rgba(56,189,248,0.55)]"
            >
              <Send className="h-4 w-4" />
              <span>TRANSMIT MESSAGE</span>
            </button>

            {submitted && (
              <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 font-mono text-xs text-emerald-200">
                Signal ready! Your mail client was triggered with the message payload. For silent
                in-browser submission in production, add your Formspree or EmailJS endpoint in{' '}
                <code>ContactSection.tsx</code>.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
