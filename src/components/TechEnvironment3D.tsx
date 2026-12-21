import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Text } from '@react-three/drei';
import * as THREE from 'three';

function EngineeringTomorrowChip({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const chipRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!chipRef.current) return;
    const t = state.clock.elapsedTime;
    chipRef.current.rotation.y = t * 0.28 + mouse.current.x * 0.45;
    chipRef.current.rotation.x = 0.42 + Math.sin(t * 0.5) * 0.08 - mouse.current.y * 0.28;
  });

  const pins = useMemo(() => [-0.85, -0.51, -0.17, 0.17, 0.51, 0.85], []);

  return (
    <group ref={chipRef}>
      {/* Main IC Package */}
      <mesh>
        <boxGeometry args={[2.3, 0.18, 2.3]} />
        <meshStandardMaterial color="#0b0818" metalness={0.85} roughness={0.22} />
      </mesh>

      {/* Glowing Silicon Die Frame */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[1.65, 0.04, 1.65]} />
        <meshStandardMaterial
          color="#130b2e"
          emissive="#7c3aed"
          emissiveIntensity={0.35}
          metalness={0.9}
          roughness={0.18}
        />
      </mesh>

      {/* Etched Neon Core Border */}
      <mesh position={[0, 0.125, 0]}>
        <boxGeometry args={[1.38, 0.015, 1.38]} />
        <meshStandardMaterial
          color="#04040a"
          emissive="#38bdf8"
          emissiveIntensity={0.55}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* ENGINEERING TOMORROW 3D Text on Chip */}
      <Text
        position={[0, 0.145, -0.12]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.155}
        color="#e0f2fe"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.08}
      >
        ENGINEERING
      </Text>
      <Text
        position={[0, 0.145, 0.14]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.155}
        color="#c084fc"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.08}
      >
        TOMORROW
      </Text>

      {/* Gold/Copper Pins on all 4 sides */}
      {pins.map((offset, idx) => (
        <group key={idx}>
          <mesh position={[offset, -0.02, 1.28]}>
            <boxGeometry args={[0.1, 0.06, 0.3]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.8} metalness={0.9} />
          </mesh>
          <mesh position={[offset, -0.02, -1.28]}>
            <boxGeometry args={[0.1, 0.06, 0.3]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.8} metalness={0.9} />
          </mesh>
          <mesh position={[1.28, -0.02, offset]}>
            <boxGeometry args={[0.3, 0.06, 0.1]} />
            <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.8} metalness={0.9} />
          </mesh>
          <mesh position={[-1.28, -0.02, offset]}>
            <boxGeometry args={[0.3, 0.06, 0.1]} />
            <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.8} metalness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function FloatingComponents() {
  const binaryTokens = useMemo(
    () => [
      { text: '0101', pos: [-3.2, 1.3, -1.2] as [number, number, number], color: '#38bdf8' },
      { text: '10110', pos: [3.1, 1.1, -1.0] as [number, number, number], color: '#a855f7' },
      { text: '0010', pos: [-2.8, -1.2, 0.5] as [number, number, number], color: '#ec4899' },
      { text: '1101', pos: [2.9, -1.1, 0.4] as [number, number, number], color: '#38bdf8' },
      { text: 'VLSI', pos: [0, 1.85, -1.8] as [number, number, number], color: '#c084fc' },
    ],
    []
  );

  return (
    <group>
      {/* Floating Microprocessors */}
      <Float speed={1.8} rotationIntensity={1.1} floatIntensity={0.7}>
        <group position={[-2.6, 0.5, 0.2]}>
          <mesh>
            <boxGeometry args={[0.55, 0.09, 0.55]} />
            <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.055, 0]}>
            <boxGeometry args={[0.28, 0.02, 0.28]} />
            <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.2} />
          </mesh>
        </group>
      </Float>

      <Float speed={2.1} rotationIntensity={1.2} floatIntensity={0.6}>
        <group position={[2.65, 0.35, 0.15]}>
          <mesh>
            <boxGeometry args={[0.5, 0.08, 0.5]} />
            <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <boxGeometry args={[0.24, 0.02, 0.24]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
          </mesh>
        </group>
      </Float>

      {/* Electrolytic Capacitor & Toroid Inductor */}
      <Float speed={2.4} rotationIntensity={1.5} floatIntensity={0.5}>
        <mesh position={[-2.1, -0.95, 0.7]}>
          <cylinderGeometry args={[0.14, 0.14, 0.42, 20]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
        </mesh>
      </Float>
      <Float speed={2.0} rotationIntensity={1.4} floatIntensity={0.5}>
        <mesh position={[2.25, -0.85, 0.65]}>
          <torusGeometry args={[0.18, 0.06, 14, 28]} />
          <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.45} metalness={0.7} roughness={0.3} />
        </mesh>
      </Float>

      {/* Floating Binary Numbers */}
      {binaryTokens.map((item, idx) => (
        <Float key={idx} speed={1.5 + idx * 0.2} floatIntensity={0.6} rotationIntensity={0.2}>
          <Text position={item.pos} fontSize={0.22} color={item.color} anchorX="center">
            {item.text}
          </Text>
        </Float>
      ))}
    </group>
  );
}

export function TechEnvironment3D() {
  const mouse = useRef({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouse.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  };

  return (
    <section
      onPointerMove={handleMove}
      className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="glass-panel relative overflow-hidden rounded-3xl border border-purple-500/25 p-4 sm:p-6">
        <div className="pointer-events-none absolute inset-0 circuit-grid-bg opacity-60" />

        <div className="relative z-10 mb-2 flex flex-wrap items-center justify-between gap-2 px-2">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
              INTERACTIVE 3D LAB ENVIRONMENT
            </span>
            <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
              ENGINEERING TOMORROW // SILICON CORE
            </h2>
          </div>
          <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
            REAL-TIME 3D RESPONSE
          </span>
        </div>

        <div className="h-[340px] w-full sm:h-[420px]" data-cursor="interactive">
          <Canvas camera={{ position: [0, 1.5, 5.2], fov: 42 }} dpr={[1, 2]}>
            <ambientLight intensity={0.6} />
            <pointLight position={[4, 4, 4]} intensity={2} color="#38bdf8" />
            <pointLight position={[-4, -2, 3]} intensity={1.8} color="#a855f7" />
            <pointLight position={[0, 3, -3]} intensity={1.5} color="#ec4899" />

            <EngineeringTomorrowChip mouse={mouse} />
            <FloatingComponents />

            <Sparkles count={70} scale={[8, 4, 5]} size={2.2} speed={0.45} color="#38bdf8" />
            <Sparkles count={45} scale={[7, 3.5, 4]} size={2.4} speed={0.35} color="#a855f7" />
          </Canvas>
        </div>
      </div>
    </section>
  );
}
