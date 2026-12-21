import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, Layers, Code2, Calendar } from 'lucide-react';
import { ABOUT_STATS, PERSONAL_INFO } from '../data/portfolioData';

function AnimatedCounter({
  target,
  suffix = '',
  isYearRange = false,
}: {
  target: number;
  suffix?: string;
  isYearRange?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(isYearRange ? 2020 : 0);

  useEffect(() => {
    if (!inView) return;
    const startVal = isYearRange ? 2020 : 0;
    const duration = 1200;
    const startTime = performance.now();

    let raf = 0;
    const update = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(startVal + (target - startVal) * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(update);
      }
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, isYearRange]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const STAT_ICONS = [Cpu, Layers, Code2, Calendar];

export function AboutSection() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-400">
          01 // IDENTITY &amp; AMBITION
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          BEYOND THE <span className="text-gradient-neon">CIRCUITS</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Bio Glass Card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-purple-600/15 blur-3xl" />

          <div className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            <p>
              I&apos;m <strong className="text-white">{PERSONAL_INFO.shortName}</strong>, an
              Electronics and Communication Engineering student at{' '}
              <span className="text-cyan-300">{PERSONAL_INFO.college}</span>.
            </p>
            <p>
              I&apos;m passionate about electronics, embedded systems, semiconductor technology and
              intelligent hardware development.
            </p>
            <p>
              I enjoy transforming innovative ideas into practical engineering solutions through
              experimentation, programming and hardware prototyping.
            </p>
            <p className="border-l-2 border-purple-500/70 pl-4 text-purple-100">
              My ultimate ambition is to contribute to the semiconductor industry and build a
              technology company that develops impactful innovations.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {[
              'Semiconductor Technology',
              'VLSI Design',
              'Embedded Systems',
              'IoT',
              'Robotics',
              'Artificial Intelligence',
              'PCB Design',
              'Hardware Innovation',
            ].map((interest) => (
              <span
                key={interest}
                className="rounded-lg border border-purple-500/25 bg-purple-950/40 px-3 py-1.5 font-mono text-xs text-purple-200"
              >
                {interest}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Animated Statistics Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
          {ABOUT_STATS.map((stat, idx) => {
            const Icon = STAT_ICONS[idx % STAT_ICONS.length];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-slate-500">
                    STAT_0{idx + 1}
                  </span>
                </div>

                <div className="mt-6">
                  <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      isYearRange={stat.isYearRange}
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-xs tracking-wide text-slate-400">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
