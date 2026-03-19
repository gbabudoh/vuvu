"use client";
import { useState } from "react";
import { useHasMounted } from "@/lib/hooks";

export default function VisionSync() {
  const [lag, setLag] = useState(0); 
  const isMounted = useHasMounted();

  if (!isMounted) return <div className="h-[500px] w-full bg-black/20 animate-pulse rounded-3xl" />;

  return (
    <div className="relative group bg-black p-1 rounded-3xl overflow-hidden border border-white/10">
      <div className="absolute top-4 right-6 z-20 text-right">
        <p className="text-xs text-cyan-500 font-mono">SIGNAL PURITY</p>
        <p className="text-2xl font-bold text-white">8K UNCOMPRESSED</p>
      </div>

      {/* Simulation of Lag vs VUVU Speed */}
      <div className="flex w-full h-[500px] gap-1">
        <div className="flex-1 bg-gray-900 overflow-hidden relative border-r border-white/10">
          <div
            className="absolute inset-0 bg-cover bg-center grayscale opacity-50"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80")',
              transform: `translateX(-${lag}px)`,
            }}
          />
          <span className="absolute bottom-4 left-4 bg-black/50 p-2 text-[10px] text-white">
            LEGACY WIRELESS
          </span>
        </div>
        <div className="flex-[2] bg-gray-900 overflow-hidden relative">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80")',
            }}
          />
          <span className="absolute bottom-4 left-4 bg-cyan-500 p-2 text-[10px] font-bold text-white">
            VUVU ZERO-LAG
          </span>
        </div>
      </div>

      <div className="p-6 bg-[#0a0a0a]">
        <label className="text-xs font-mono text-gray-500 uppercase">
          Simulate Signal Interference
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={lag}
          onChange={(e) => setLag(Number(e.target.value))}
          className="w-full h-1 bg-gray-800 accent-cyan-500 mt-2"
        />
      </div>
    </div>
  );
}
