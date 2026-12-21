import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [stageText, setStageText] = useState('INITIALIZING SRIHARINIVAS.EXE');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;

    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 40) {
        setStageText('INITIALIZING SRIHARINIVAS.EXE');
      } else if (pct < 92) {
        setStageText('LOADING ENGINEERING PORTFOLIO...');
      } else {
        setStageText('100% SYSTEM READY');
      }

      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 480);
        }, 320);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-[#04040a] px-6 circuit-grid-bg"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),transparent_55%)]" />

          {/* Assembling Semiconductor Chip SVG */}
          <div className="relative mb-8 flex h-44 w-44 items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-cyan-400/30"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-3 rounded-full border border-purple-500/30"
            />

            <svg viewBox="0 0 180 180" className="h-36 w-36 drop-shadow-[0_0_24px_rgba(168,85,247,0.55)]">
              {/* Top Pins */}
              {[46, 68, 90, 112, 134].map((x, i) => (
                <motion.rect
                  key={`top-${x}`}
                  x={x - 3}
                  y={16}
                  width={6}
                  height={20}
                  rx={2}
                  fill="#38bdf8"
                  initial={{ y: -12, opacity: 0 }}
                  animate={{ y: 16, opacity: 1 }}
                  transition={{ delay: i * 0.06, duration: 0.45 }}
                />
              ))}
              {/* Bottom Pins */}
              {[46, 68, 90, 112, 134].map((x, i) => (
                <motion.rect
                  key={`bot-${x}`}
                  x={x - 3}
                  y={144}
                  width={6}
                  height={20}
                  rx={2}
                  fill="#38bdf8"
                  initial={{ y: 172, opacity: 0 }}
                  animate={{ y: 144, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.45 }}
                />
              ))}
              {/* Left Pins */}
              {[46, 68, 90, 112, 134].map((y, i) => (
                <motion.rect
                  key={`left-${y}`}
                  x={16}
                  y={y - 3}
                  width={20}
                  height={6}
                  rx={2}
                  fill="#a855f7"
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 16, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.45 }}
                />
              ))}
              {/* Right Pins */}
              {[46, 68, 90, 112, 134].map((y, i) => (
                <motion.rect
                  key={`right-${y}`}
                  x={144}
                  y={y - 3}
                  width={20}
                  height={6}
                  rx={2}
                  fill="#a855f7"
                  initial={{ x: 172, opacity: 0 }}
                  animate={{ x: 144, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.45 }}
                />
              ))}

              {/* Substrate Frame */}
              <motion.rect
                x={36}
                y={36}
                width={108}
                height={108}
                rx={14}
                fill="#0d071d"
                stroke="#a855f7"
                strokeWidth={2.5}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              />

              {/* Inner Silicon Die */}
              <motion.rect
                x={56}
                y={56}
                width={68}
                height={68}
                rx={8}
                fill="#140b2e"
                stroke="#38bdf8"
                strokeWidth={2}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.5 }}
              />

              {/* Glowing Core */}
              <motion.rect
                x={74}
                y={74}
                width={32}
                height={32}
                rx={4}
                fill="url(#chipCoreGrad)"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 1, 0.7, 1] }}
                transition={{ delay: 0.65, duration: 1.2, repeat: Infinity }}
              />
              <defs>
                <linearGradient id="chipCoreGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="relative z-10 w-full max-w-md text-center">
            <p className="font-mono text-xs tracking-[0.28em] text-cyan-300 sm:text-sm">
              {stageText}
            </p>

            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-900/90 border border-purple-500/30 p-0.5">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 shadow-[0_0_16px_rgba(56,189,248,0.7)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-xs text-slate-400">
              <span>SRIHARINIVAS_ECE_LAB_OS</span>
              <span className="text-purple-300">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
