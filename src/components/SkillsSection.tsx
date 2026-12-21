import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Terminal,
  Cpu,
  CircuitBoard,
  Atom,
  Code2,
  Microchip,
  Radio,
  Wrench,
  Bot,
  Brain,
  Layers,
  Activity,
} from 'lucide-react';
import { TECH_STACK, SkillItem } from '../data/portfolioData';

const CATEGORIES: SkillItem['category'][] = [
  'PROGRAMMING',
  'EMBEDDED SYSTEMS',
  'ELECTRONICS',
  'EMERGING TECHNOLOGIES',
];

function getSkillIcon(name: string) {
  switch (name) {
    case 'C':
    case 'C++':
    case 'Python':
      return Code2;
    case 'ESP32':
    case 'Arduino':
    case 'Microcontrollers':
      return Microchip;
    case 'Circuit Design':
    case 'PCB Design':
      return CircuitBoard;
    case 'Sensors':
      return Activity;
    case 'Hardware Prototyping':
      return Wrench;
    case 'VLSI':
      return Layers;
    case 'Semiconductor Technology':
      return Atom;
    case 'IoT':
      return Radio;
    case 'Robotics':
      return Bot;
    case 'AI':
      return Brain;
    default:
      return Cpu;
  }
}

function SkillCard3D({ skill, index }: { skill: SkillItem; index: number }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = getSkillIcon(skill.name);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 14, ry: x * 14 });
  };

  const accentBorder =
    skill.accent === 'cyan'
      ? 'hover:border-cyan-400/60'
      : skill.accent === 'magenta'
      ? 'hover:border-pink-400/60'
      : skill.accent === 'blue'
      ? 'hover:border-sky-400/60'
      : 'hover:border-purple-400/60';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.18s ease-out',
      }}
      className={`glass-panel group relative overflow-hidden rounded-2xl p-5 transition-colors ${accentBorder}`}
      data-cursor="interactive"
    >
      {/* Animated Circuit Background Pattern */}
      <svg
        className="pointer-events-none absolute right-0 top-0 h-28 w-28 opacity-15 transition-opacity group-hover:opacity-35"
        viewBox="0 0 100 100"
      >
        <path d="M10 20 H55 L70 35 H95" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
        <path d="M25 75 H60 L75 60 H95" fill="none" stroke="#a855f7" strokeWidth="1.5" />
        <circle cx="55" cy="20" r="2.5" fill="#38bdf8" />
        <circle cx="60" cy="75" r="2.5" fill="#a855f7" />
      </svg>

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/35 bg-purple-950/50 text-cyan-300 shadow-[0_0_15px_rgba(56,189,248,0.18)] transition group-hover:scale-110 group-hover:border-cyan-400">
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-md border border-slate-700/80 bg-slate-900/70 px-2 py-0.5 font-mono text-[10px] tracking-wider text-slate-400">
          {skill.tag}
        </span>
      </div>

      <h3 className="relative z-10 mt-4 font-display text-lg font-semibold text-white">
        {skill.name}
      </h3>
      <p className="relative z-10 mt-2 text-sm leading-relaxed text-slate-400">
        {skill.description}
      </p>
    </motion.div>
  );
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<'ALL' | SkillItem['category']>('ALL');

  const filtered =
    activeCategory === 'ALL'
      ? TECH_STACK
      : TECH_STACK.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.28em] text-purple-400">
            02 // CORE CAPABILITIES
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            MY <span className="text-gradient-neon">TECH STACK</span>
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {(['ALL', ...CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-lg px-3.5 py-2 font-mono text-xs tracking-wider transition ${
                activeCategory === cat
                  ? 'border border-cyan-400/50 bg-cyan-500/15 text-cyan-200 shadow-[0_0_16px_rgba(56,189,248,0.2)]'
                  : 'border border-purple-500/20 bg-purple-950/30 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((skill, idx) => (
          <SkillCard3D key={skill.name} skill={skill} index={idx} />
        ))}
      </div>

      <div className="mt-8 flex items-center gap-2 font-mono text-xs text-slate-500">
        <Terminal className="h-4 w-4 text-purple-400" />
        <span>Hover or tilt cards to inspect hardware &amp; software modules.</span>
      </div>
    </section>
  );
}
