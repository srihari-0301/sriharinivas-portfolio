import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 550, damping: 38 });
  const cursorY = useSpring(-100, { stiffness: 550, damping: 38 });
  const ringX = useSpring(-100, { stiffness: 220, damping: 24 });
  const ringY = useSpring(-100, { stiffness: 220, damping: 24 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-enabled');

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (
        target?.closest('a, button, input, textarea, [role="button"], [data-cursor="interactive"]')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [cursorX, cursorY, ringX, ringY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isPressed ? 0.8 : isHovering ? 1.65 : 1,
          borderColor: isHovering ? 'rgba(56, 189, 248, 0.9)' : 'rgba(168, 85, 247, 0.65)',
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 -ml-5 -mt-5 h-10 w-10 rounded-full border border-purple-400/70 bg-purple-500/5 shadow-[0_0_16px_rgba(168,85,247,0.35)]"
      />
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{
          scale: isPressed ? 1.5 : isHovering ? 0.6 : 1,
          backgroundColor: isHovering ? '#38bdf8' : '#ec4899',
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full shadow-[0_0_10px_#38bdf8]"
      />
    </div>
  );
}
