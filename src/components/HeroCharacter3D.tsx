import { useState } from 'react';

export function HeroCharacter3D() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({ rx: -ny * 7, ry: nx * 7 });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative h-[430px] w-full sm:h-[510px] lg:h-[570px]"
      data-cursor="interactive"
    >
      {/* Midnight Purple & Dark Navy Ambient Backdrop */}
      <div className="pointer-events-none absolute inset-4 rounded-3xl bg-[radial-gradient(circle_at_50%_42%,rgba(124,58,237,0.24),rgba(15,23,42,0.25)_48%,transparent_76%)] blur-2xl" />

      <div className="relative flex h-full w-full items-center justify-center p-4">
        <div
          style={{
            transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 0.18s ease-out',
          }}
          className="relative h-full w-full overflow-hidden rounded-2xl border border-cyan-400/30 shadow-[0_0_45px_rgba(56,189,248,0.18)]"
        >
          <img
            src="/images/sriharinivas-vr-avatar.jpg"
            alt="Sriharinivas R 3D VR Innovator Portrait"
            className="h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04040a]/75 via-transparent to-purple-500/10" />
        </div>
      </div>

      {/* HUD Telemetry Overlay */}
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-purple-500/25 bg-[#070512]/75 px-3.5 py-2 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />
          <span className="font-mono text-[11px] tracking-wider text-cyan-300">
            DIGITAL_TWIN // SRIHARINIVAS_R
          </span>
        </div>
        <span className="hidden font-mono text-[10px] text-slate-400 sm:inline">
          MOVE CURSOR TO INTERACT
        </span>
      </div>
    </div>
  );
}
