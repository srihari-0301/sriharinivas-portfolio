import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Cpu, Layers, Sparkles as SparklesIcon } from 'lucide-react';
import * as THREE from 'three';
import { SILICON_LAYERS } from '../data/portfolioData';

function InteractiveSiliconChip({
  activeLayerIndex,
  exploded,
}: {
  activeLayerIndex: number;
  exploded: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const layerRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.22;
      groupRef.current.rotation.x = 0.45 + Math.sin(t * 0.4) * 0.05;
    }

    layerRefs.current.forEach((layerEl, idx) => {
      if (!layerEl) return;
      const targetY = exploded ? (idx - 2) * 0.48 : (idx - 2) * 0.11;
      layerEl.position.y = THREE.MathUtils.lerp(layerEl.position.y, targetY, 0.08);
    });
  });

  return (
    <group ref={groupRef}>
      {SILICON_LAYERS.map((layer, idx) => {
        const isActive = idx === activeLayerIndex;
        const size = idx === 0 ? 2.5 : idx === 4 ? 2.3 : 1.95 - idx * 0.08;
        const height = idx === 0 ? 0.08 : 0.06;

        return (
          <group
            key={layer.id}
            ref={(el) => {
              layerRefs.current[idx] = el;
            }}
          >
            {idx === 0 ? (
              /* Circular Silicon Wafer Substrate */
              <mesh>
                <cylinderGeometry args={[1.55, 1.55, 0.07, 48]} />
                <meshStandardMaterial
                  color="#0b1120"
                  emissive={layer.color}
                  emissiveIntensity={isActive ? 0.65 : 0.18}
                  metalness={0.92}
                  roughness={0.18}
                />
              </mesh>
            ) : (
              <mesh>
                <boxGeometry args={[size, height, size]} />
                <meshStandardMaterial
                  color={isActive ? '#1e103c' : '#0b0818'}
                  emissive={layer.color}
                  emissiveIntensity={isActive ? 0.75 : 0.2}
                  metalness={0.85}
                  roughness={0.22}
                  transparent
                  opacity={isActive ? 0.96 : 0.78}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function SiliconVisionSection() {
  const [activeLayerIdx, setActiveLayerIdx] = useState(1);
  const [exploded, setExploded] = useState(true);

  const activeLayer = SILICON_LAYERS[activeLayerIdx];

  return (
    <section
      id="silicon-vision"
      className="relative my-10 overflow-hidden border-y border-cyan-500/25 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.12)_0%,rgba(124,58,237,0.12)_42%,#030208_85%)] py-24"
    >
      {/* Concentric Silicon Wafer Ring Backdrop */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
        <div className="h-[520px] w-[520px] rounded-full border border-cyan-400/30" />
        <div className="absolute h-[760px] w-[760px] rounded-full border border-purple-500/25" />
        <div className="absolute h-[980px] w-[980px] rounded-full border border-pink-500/15" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.26em] text-cyan-300">
            <Cpu className="h-3.5 w-3.5" />
            05 // SEMICONDUCTOR VISION
          </span>

          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-wide text-white sm:text-5xl">
            FROM CIRCUITS TO <span className="text-gradient-neon">SILICON</span>
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            &ldquo;Every great technology begins with an idea. My ambition is to transform those
            ideas into intelligent hardware and contribute to the future of semiconductor
            innovation.&rdquo;
          </p>
        </motion.div>

        {/* Interactive 3D Chip Layer Explorer */}
        <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* 3D Microchip Canvas */}
          <div className="glass-panel relative overflow-hidden rounded-3xl border border-cyan-400/30 p-4 lg:col-span-7">
            <div className="flex items-center justify-between px-2 pb-2">
              <span className="font-mono text-xs text-cyan-300">
                INTERACTIVE VLSI CHIP LAYER STACK
              </span>
              <button
                onClick={() => setExploded((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/40 bg-purple-950/60 px-3 py-1.5 font-mono text-[11px] text-purple-200 transition hover:border-cyan-400"
              >
                <Layers className="h-3.5 w-3.5 text-cyan-400" />
                {exploded ? 'COLLAPSE DIE' : 'EXPLODE LAYERS'}
              </button>
            </div>

            <div className="h-[340px] w-full sm:h-[420px]" data-cursor="interactive">
              <Canvas camera={{ position: [0, 2.2, 4.6], fov: 40 }} dpr={[1, 2]}>
                <ambientLight intensity={0.65} />
                <pointLight position={[4, 5, 4]} intensity={2.2} color="#38bdf8" />
                <pointLight position={[-4, -2, 3]} intensity={1.8} color="#a855f7" />
                <pointLight position={[0, 2, -4]} intensity={1.5} color="#ec4899" />

                <InteractiveSiliconChip
                  activeLayerIndex={activeLayerIdx}
                  exploded={exploded}
                />

                <Sparkles count={55} scale={[6, 4, 5]} size={2.2} speed={0.4} color="#38bdf8" />
              </Canvas>
            </div>
          </div>

          {/* Layer Selector Controls */}
          <div className="space-y-3 lg:col-span-5">
            {SILICON_LAYERS.map((layer, idx) => {
              const isSelected = idx === activeLayerIdx;
              return (
                <button
                  key={layer.id}
                  onClick={() => setActiveLayerIdx(idx)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-cyan-400/70 bg-cyan-950/35 shadow-[0_0_24px_rgba(56,189,248,0.2)]'
                      : 'border-purple-500/20 bg-[#090517]/75 hover:border-purple-400/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tracking-wider text-white">
                      {layer.name}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: layer.color,
                        boxShadow: `0 0 10px ${layer.color}`,
                      }}
                    />
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-cyan-300/90">{layer.subtitle}</p>
                  {isSelected && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {layer.description}
                    </p>
                  )}
                </button>
              );
            })}

            <div className="flex items-center gap-2 pt-2 font-mono text-xs text-purple-300">
              <SparklesIcon className="h-4 w-4 text-cyan-400" />
              <span>Active Layer: {activeLayer.subtitle}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
