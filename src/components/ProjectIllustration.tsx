interface ProjectIllustrationProps {
  slug: string;
  accentColor: string;
}

export function ProjectIllustration({ slug, accentColor }: ProjectIllustrationProps) {
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#060411]">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${accentColor}, transparent 70%)`,
        }}
      />

      {slug === 'ecovend' && (
        <svg viewBox="0 0 260 140" className="h-full w-full p-4">
          <rect x="30" y="25" width="75" height="90" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
          <rect x="42" y="38" width="51" height="22" rx="3" fill="#082f49" stroke="#38bdf8" strokeWidth="1" />
          <text x="67.5" y="52" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="monospace">
            ESP32+RFID
          </text>
          <rect x="45" y="72" width="45" height="30" rx="4" fill="#1e1b4b" stroke="#a855f7" strokeWidth="1.2" />
          <path d="M105 70 H155" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="178" cy="70" r="24" fill="#0f172a" stroke="#a855f7" strokeWidth="1.8" />
          <text x="178" y="68" textAnchor="middle" fill="#e9d5ff" fontSize="8" fontFamily="monospace">
            SERVO
          </text>
          <text x="178" y="80" textAnchor="middle" fill="#38bdf8" fontSize="7" fontFamily="monospace">
            REWARD+
          </text>
          <rect x="215" y="42" width="24" height="56" rx="4" fill="#0c0a1d" stroke="#ec4899" strokeWidth="1.4" />
          <text x="227" y="73" textAnchor="middle" fill="#f9a8d4" fontSize="7" fontFamily="monospace">
            LCD
          </text>
        </svg>
      )}

      {slug === 'wristvolt' && (
        <svg viewBox="0 0 260 140" className="h-full w-full p-4">
          <rect x="55" y="52" width="150" height="36" rx="18" fill="#130b2e" stroke="#a855f7" strokeWidth="1.8" />
          <rect x="98" y="40" width="64" height="60" rx="10" fill="#0b0719" stroke="#38bdf8" strokeWidth="2" />
          <path d="M126 52 L118 70 H130 L124 88 L140 66 H128 Z" fill="#a855f7" stroke="#38bdf8" strokeWidth="1" />
          <path d="M30 45 Q45 30 60 45" fill="none" stroke="#ec4899" strokeWidth="1.5" />
          <path d="M200 95 Q215 110 230 95" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="130" y="122" textAnchor="middle" fill="#c084fc" fontSize="8" fontFamily="monospace">
            THERMAL + MOTION HARVESTING
          </text>
        </svg>
      )}

      {slug === 'aquanodule' && (
        <svg viewBox="0 0 260 140" className="h-full w-full p-4">
          <path d="M15 34 Q55 24 95 34 T175 34 T245 34" fill="none" stroke="#00d2ff" strokeWidth="1.5" opacity="0.6" />
          <rect x="90" y="50" width="80" height="40" rx="20" fill="#082f49" stroke="#00d2ff" strokeWidth="1.8" />
          <circle cx="115" cy="70" r="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
          <circle cx="145" cy="70" r="6" fill="#a855f7" />
          <circle cx="130" cy="96" r="16" fill="none" stroke="#00d2ff" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="130" cy="96" r="28" fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          <text x="130" y="130" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="monospace">
            SUBSEA MINERAL &amp; METAL SENSOR
          </text>
        </svg>
      )}

      {slug === 'smart-motor-guard' && (
        <svg viewBox="0 0 260 140" className="h-full w-full p-4">
          <rect x="40" y="42" width="76" height="54" rx="8" fill="#1e1b4b" stroke="#ec4899" strokeWidth="1.8" />
          <line x1="52" y1="42" x2="52" y2="96" stroke="#ec4899" strokeWidth="1" opacity="0.5" />
          <line x1="64" y1="42" x2="64" y2="96" stroke="#ec4899" strokeWidth="1" opacity="0.5" />
          <line x1="76" y1="42" x2="76" y2="96" stroke="#ec4899" strokeWidth="1" opacity="0.5" />
          <rect x="116" y="62" width="24" height="14" fill="#38bdf8" />
          <path d="M148 52 L182 36 M148 70 L182 70 M148 88 L182 104" stroke="#a855f7" strokeWidth="1.4" />
          <rect x="184" y="25" width="54" height="22" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="211" y="39" textAnchor="middle" fill="#7dd3fc" fontSize="7" fontFamily="monospace">
            VIB / RPM
          </text>
          <rect x="184" y="59" width="54" height="22" rx="4" fill="#0f172a" stroke="#ec4899" strokeWidth="1.2" />
          <text x="211" y="73" textAnchor="middle" fill="#f9a8d4" fontSize="7" fontFamily="monospace">
            TEMP / AMP
          </text>
          <rect x="184" y="93" width="54" height="22" rx="4" fill="#0f172a" stroke="#a855f7" strokeWidth="1.2" />
          <text x="211" y="107" textAnchor="middle" fill="#e9d5ff" fontSize="7" fontFamily="monospace">
            ESP32 NODE
          </text>
        </svg>
      )}

      {slug === 'altos-ai' && (
        <svg viewBox="0 0 260 140" className="h-full w-full p-4">
          <circle cx="130" cy="68" r="30" fill="#130b2e" stroke="#a855f7" strokeWidth="2" />
          <circle cx="130" cy="68" r="42" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="5 4" />
          <text x="130" y="66" textAnchor="middle" fill="#e9d5ff" fontSize="10" fontWeight="bold" fontFamily="monospace">
            ALTOS
          </text>
          <text x="130" y="78" textAnchor="middle" fill="#38bdf8" fontSize="7.5" fontFamily="monospace">
            AI CORE
          </text>
          <line x1="55" y1="44" x2="92" y2="58" stroke="#38bdf8" strokeWidth="1.3" />
          <line x1="55" y1="92" x2="92" y2="78" stroke="#ec4899" strokeWidth="1.3" />
          <line x1="205" y1="44" x2="168" y2="58" stroke="#a855f7" strokeWidth="1.3" />
          <line x1="205" y1="92" x2="168" y2="78" stroke="#38bdf8" strokeWidth="1.3" />
          <circle cx="52" cy="44" r="5" fill="#38bdf8" />
          <circle cx="52" cy="92" r="5" fill="#ec4899" />
          <circle cx="208" cy="44" r="5" fill="#a855f7" />
          <circle cx="208" cy="92" r="5" fill="#38bdf8" />
        </svg>
      )}
    </div>
  );
}
