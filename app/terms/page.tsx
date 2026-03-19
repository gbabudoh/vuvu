"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Gavel, Cpu, Share2, Layers, ShieldCheck } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-cyan-500/30 font-sans overflow-x-hidden">
      {/* Background Neural Mesh */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[100px] rounded-full" />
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
             <Gavel className="w-5 h-5 text-purple-500" />
             VUVU <span className="text-gray-500">TERMS</span>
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-mono tracking-[0.2em] uppercase mb-8">
             <Layers className="w-3 h-3" /> Mesh Governance Agreement
          </div>
          <h1 className="text-6xl font-black tracking-tighter mb-8 leading-[0.9]">
            Terms of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40 italic">Sync 2026</span>
          </h1>
          <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
            By activating your VUVU Wireless Core, you enter into a decentralized mesh synchronization agreement. Zero latency requires collective node integrity.
          </p>
        </motion.header>

        <section className="space-y-24 mb-32">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="p-10 rounded-[40px] bg-white/[0.03] border border-white/5">
                 <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                    <Cpu className="text-purple-500 w-5 h-5" />
                    Node Responsibility
                 </h3>
                 <p className="text-gray-500 text-sm leading-relaxed">
                    User is responsible for the health and power-sync of their local VUVU Core. Disruption of own node does not entitle user to centralized relay compensation.
                 </p>
              </div>
              <div className="p-10 rounded-[40px] bg-white/[0.03] border border-white/5">
                 <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                    <Share2 className="text-purple-500 w-5 h-5" />
                    Mesh Sharing
                 </h3>
                 <p className="text-gray-500 text-sm leading-relaxed">
                    By default, your node remains private. If you enable &apos;Public Mesh Relay&apos;, you agree to anonymous data transit for the VUVU community.
                 </p>
              </div>
           </div>

           <div className="prose prose-invert prose-purple max-w-none">
              <h2 className="text-3xl font-black italic tracking-tighter mb-10 pb-4 border-b border-white/5 uppercase italic">Collective Directives</h2>
              <div className="space-y-12 text-gray-400 leading-relaxed font-light">
                 <div className="group">
                    <h4 className="text-white font-bold mb-4">1. License of Synchronization</h4>
                    <p>
                       VUVU Wireless grants you a revocable, non-exclusive license to sync with the global Pro-Network. This sync is contingent on maintaining hardware integrity and following neural safety protocols.
                    </p>
                 </div>
                 <div className="group">
                    <h4 className="text-white font-bold mb-4">2. Biological Compatibility</h4>
                    <p>
                       VUVU Wireless systems are designed to interact with modern biological interfaces. Use of unauthorized 3rd-party neuro-links may void your sync stability warranty.
                    </p>
                 </div>
                 <div className="group">
                    <h4 className="text-white font-bold mb-4 flex items-center gap-3">
                       <ShieldCheck className="text-green-500 w-4 h-4" />
                       Ecosystem Sync Safety
                    </h4>
                    <p>
                       VUVU products are high-performance mesh nodes. User agrees not to reverse-engineer the neural-link lattice or attempt to bypass the decentralized MinIO storage encryption.
                    </p>
                 </div>
              </div>
           </div>
        </section>

        <footer className="mt-40 pt-10 border-t border-white/5 text-center">
           <p className="text-[10px] font-mono text-gray-600 tracking-[0.4em] uppercase">VUVU WIRELESS // TERMS OF SYNC // 2026</p>
        </footer>
      </main>
    </div>
  );
}
