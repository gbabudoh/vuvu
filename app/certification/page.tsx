"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Shield, CheckCircle, Cpu, Zap, Activity, Award } from "lucide-react";

export default function CertificationPage() {
  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-cyan-500/30 font-sans overflow-x-hidden">
      {/* Background Neural Mesh */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/5 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.02]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 border-b border-white/5 bg-black/40 backdrop-blur-2xl">
        <div className="max-w-5xl mx-auto px-6 h-24 flex items-center justify-between">
          <Link href="/shop" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Ecosystem
          </Link>
          <div className="text-xl font-bold tracking-tighter flex items-center gap-3">
             <Award className="w-5 h-5 text-emerald-500" />
             VUVU <span className="text-gray-500">CERTIFIED</span>
          </div>
          <div className="w-24" />
        </div>
      </nav>

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-32">
        <motion.header 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono tracking-[0.2em] uppercase mb-8">
             <Shield className="w-3 h-3" /> Neural Safety Standard
          </div>
          <h1 className="text-6xl font-black tracking-tighter mb-8 leading-[0.9]">
            Certified <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40 italic">Node 2026</span>
          </h1>
          <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
            Every VUVU Wireless component undergoes rigorous mesh validation to ensure zero-latency synchronization and biological hardware safety.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
           {[
             { title: "Mesh Integrity", status: "VERIFIED", icon: Cpu, color: "emerald" },
             { title: "Resonant Power", status: "OPTIMIZED", icon: Zap, color: "cyan" },
             { title: "Neuro-Link L2", status: "ENCRYPTED", icon: Activity, color: "blue" },
             { title: "Latency Zero", status: "STABLE", icon: Shield, color: "emerald" }
           ].map((item, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.1 * idx }}
               className="p-8 rounded-[35px] bg-white/[0.03] border border-white/5 flex items-center justify-between group hover:border-emerald-500/30 transition-colors"
             >
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                      <item.icon className={`w-5 h-5 text-${item.color}-500`} />
                   </div>
                   <div className="font-bold underline decoration-white/10 group-hover:decoration-emerald-500/50 transition-all">{item.title}</div>
                </div>
                <div className="text-[10px] font-mono text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded flex items-center gap-2">
                   <CheckCircle className="w-3 h-3" /> {item.status}
                </div>
             </motion.div>
           ))}
        </div>

        <section className="prose prose-invert prose-emerald max-w-none">
           <h2 className="text-3xl font-black italic tracking-tighter mb-10 pb-4 border-b border-white/5 uppercase italic">Standard Directives</h2>
           <div className="space-y-12 text-gray-400 leading-relaxed font-light">
              <div className="group">
                 <h4 className="text-white font-bold mb-4">VS-2026: Resonant Frequency Safety</h4>
                 <p>
                    VUVU Wireless products operate in the ultra-high resonant frequency spectrum for power transfer. Our certification ensures that all fields conform to the &apos;Neural Safety Lattice 1.0&apos;, causing zero interference with biological neural pathways or cardiac electronics.
                 </p>
              </div>
              <div className="group">
                 <h4 className="text-white font-bold mb-4">VM-12: Decentralized Node Stability</h4>
                 <p>
                    A &apos;Certified Node&apos; must maintain a 99.99% mesh availability. Our hardware is stress-tested to operate in high-density mesh environments where over 1,000 nodes are syncing within a single neural grid.
                 </p>
              </div>
              <div className="group">
                 <h4 className="text-white font-bold mb-4 flex items-center gap-3">
                    <CheckCircle className="text-emerald-500 w-4 h-4" />
                    PQC-Standard Readiness
                 </h4>
                 <p>
                    Hardware-level verification of post-quantum cryptographic processors. Every certified VUVU product includes a dedicated HSM for managing decentralized MinIO and Nextcloud keys.
                 </p>
              </div>
           </div>
        </section>

        <footer className="mt-40 pt-10 border-t border-white/5 text-center">
           <p className="text-[10px] font-mono text-gray-600 tracking-[0.4em] uppercase">VUVU WIRELESS // NEURAL CERTIFICATION // 2026</p>
        </footer>
      </main>
    </div>
  );
}
