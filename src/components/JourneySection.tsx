import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Lightbulb, Users, X, FileImage } from 'lucide-react';
import { TIMELINE_DATA, TimelineEntry } from '../data/portfolioData';

function getCategoryIcon(category: TimelineEntry['category']) {
  switch (category) {
    case 'Academic':
      return GraduationCap;
    case 'Leadership':
      return Briefcase;
    case 'Innovation':
      return Lightbulb;
    case 'Certification':
      return Award;
    case 'Community':
      return Users;
  }
}

export function JourneySection() {
  const [selectedCert, setSelectedCert] = useState<TimelineEntry | null>(null);

  return (
    <section id="journey" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-12">
        <span className="font-mono text-xs uppercase tracking-[0.28em] text-purple-400">
          04 // EXPERIENCE &amp; ACHIEVEMENTS
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          MY <span className="text-gradient-neon">JOURNEY</span>
        </h2>
      </div>

      <div className="relative mx-auto max-w-4xl">
        {/* Vertical Neon Signal Line */}
        <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500 opacity-45 md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-8">
          {TIMELINE_DATA.map((item, idx) => {
            const Icon = getCategoryIcon(item.category);
            const isLeft = idx % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`relative flex items-start gap-6 md:justify-between ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Node Dot */}
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-400/60 bg-[#090517] text-cyan-300 shadow-[0_0_18px_rgba(56,189,248,0.4)] md:absolute md:left-1/2 md:-translate-x-1/2">
                  <Icon className="h-4 w-4" />
                </div>

                {/* Card */}
                <div className="glass-panel glass-panel-hover w-full rounded-2xl p-5 md:w-[calc(50%-2.5rem)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-wider text-cyan-400">
                      {item.period}
                    </span>
                    <span className="rounded-full border border-purple-500/30 bg-purple-950/50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-purple-200">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-400">{item.organization}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>

                  {item.hasCertificate && (
                    <button
                      onClick={() => setSelectedCert(item)}
                      className="mt-4 inline-flex items-center gap-2 rounded-lg border border-pink-500/35 bg-pink-500/10 px-3 py-1.5 font-mono text-xs text-pink-200 transition hover:border-pink-400 hover:bg-pink-500/20"
                    >
                      <FileImage className="h-3.5 w-3.5" />
                      <span>VIEW CERTIFICATE PLACEHOLDER</span>
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Certificate Placeholder Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-lg rounded-3xl p-6"
            >
              <button
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 rounded-lg border border-purple-500/30 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                CERTIFICATE SLOT
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                {selectedCert.certificateTitle || selectedCert.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-purple-300">{selectedCert.organization}</p>

              <div className="mt-5 flex h-56 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-purple-500/40 bg-[#05030d] p-6 text-center">
                <Award className="mb-3 h-10 w-10 text-cyan-400" />
                <p className="font-mono text-xs text-slate-300">
                  Replaceable Certificate Image Placeholder
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">
                  Add your certificate image to <code className="text-cyan-300">public/certificates/{selectedCert.id}.jpg</code> to display it here.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
