import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Mail, Sparkles } from 'lucide-react';
import { HeroCharacter3D } from './HeroCharacter3D';
import { PERSONAL_INFO } from '../data/portfolioData';

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-12 circuit-grid-bg"
    >
      {/* Ambient Background Glows & Circuit SVG Traces */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]" />

      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 180 H180 L220 220 H440"
          fill="none"
          stroke="#a855f7"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <path
          d="M1440 520 H1180 L1130 470 H880"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Typography & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/35 bg-purple-950/50 px-4 py-1.5 backdrop-blur-md">
            <Cpu className="h-3.5 w-3.5 text-cyan-400" />
            <span className="font-mono text-xs tracking-[0.2em] text-purple-200">
              KPRIET // ECE {PERSONAL_INFO.academicYear}
            </span>
          </div>

          <p className="font-mono text-sm font-semibold tracking-[0.3em] text-cyan-400 sm:text-base">
            HELLO, I&apos;M
          </p>

          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-6xl">
            <span className="text-gradient-neon">{PERSONAL_INFO.name}</span>
          </h1>

          <h2 className="mt-3 font-display text-lg font-medium tracking-wide text-slate-200 sm:text-xl">
            {PERSONAL_INFO.title}
          </h2>

          <p className="mt-2 font-mono text-xs tracking-wider text-purple-300/90 sm:text-sm">
            Embedded Systems Developer &bull; Aspiring Semiconductor Entrepreneur
          </p>

          <p className="mt-6 max-w-xl border-l-2 border-cyan-400/60 pl-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            &ldquo;Building intelligent hardware and exploring the future of semiconductor
            technology.&rdquo;
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollTo('projects')}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-cyan-500 px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-white shadow-[0_0_28px_rgba(168,85,247,0.45)] transition hover:scale-[1.02] hover:shadow-[0_0_38px_rgba(56,189,248,0.6)] sm:text-sm"
            >
              <Sparkles className="h-4 w-4" />
              <span>EXPLORE MY PROJECTS</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2.5 rounded-xl border border-cyan-400/40 bg-[#0d081d]/70 px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-cyan-200 backdrop-blur-md transition hover:border-cyan-300 hover:bg-cyan-500/10 sm:text-sm"
            >
              <Mail className="h-4 w-4 text-cyan-400" />
              <span>CONTACT ME</span>
            </button>
          </div>
        </motion.div>

        {/* Right 3D Digital Human Character */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="lg:col-span-6"
        >
          <div className="glass-panel relative overflow-hidden rounded-3xl border border-purple-500/30 p-2 sm:p-4">
            <HeroCharacter3D />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
