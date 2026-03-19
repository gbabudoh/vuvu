"use client";

import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Sphere,
  MeshDistortMaterial,
  Float,
} from "@react-three/drei";
import { useState } from "react";
import { useHasMounted } from "@/lib/hooks";

// This simulates the "Energy Core" of VUVU
function EnergyCore({ powerLevel }: { powerLevel: number }) {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere args={[1, 64, 64]}>
        <MeshDistortMaterial
          color={powerLevel > 80 ? "#00f2ff" : "#ffaa00"}
          speed={3}
          distort={0.4}
          radius={1}
          emissive="#00f2ff"
          emissiveIntensity={powerLevel / 50}
        />
      </Sphere>
    </Float>
  );
}

export default function EnergyVisualizer() {
  const [efficiency, setEfficiency] = useState(99.8);
  const isMounted = useHasMounted();

  if (!isMounted) return <div className="h-[600px] w-full bg-[#050505] animate-pulse rounded-3xl" />;

  return (
    <div className="h-[600px] w-full bg-[#050505] rounded-3xl relative overflow-hidden border border-white/10">
      <div className="absolute top-8 left-8 z-10">
        <h3 className="text-2xl font-bold tracking-tighter">
          VUVU ENERGY <span className="text-cyan-400">CORE</span>
        </h3>
        <p className="text-gray-500 font-mono">Wireless Transmission Efficiency</p>
        <div className="text-5xl font-bold text-cyan-400 mt-2">
          {efficiency}%
        </div>
      </div>

      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#00f2ff" />

        <EnergyCore powerLevel={efficiency} />

        <OrbitControls enableZoom={false} />
      </Canvas>

      <div className="absolute bottom-8 right-8 flex gap-4">
        <button
          onClick={() => setEfficiency(99.9)}
          className="px-6 py-2 bg-white/10 border border-white/20 rounded-full hover:bg-cyan-500/20 transition-all text-white"
        >
          Optimize Grid
        </button>
      </div>
    </div>
  );
}
