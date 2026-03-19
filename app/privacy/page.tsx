"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Lock, Globe, EyeOff, Zap, Cpu } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-cyan-500/30 font-sans overflow-x-hidden">
      {/* Background Neural Mesh */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[100px] rounded-full" />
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
             <ShieldCheck className="w-5 h-5 text-cyan-500" />
             VUVU <span className="text-gray-500">PRIVACY</span>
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono tracking-[0.2em] uppercase mb-8">
             <Lock className="w-3 h-3" /> Zero-Trust Neural Relay
          </div>
          <h1 className="text-6xl font-black tracking-tighter mb-8 leading-[0.9]">
            Privacy <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40 italic">Protocol 4.0</span>
          </h1>
          <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
            In the VUVU Mesh, privacy is not a setting. It is the architectural foundation. Your data is decentralized across nodes you control.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
           {[
             {
               title: "Post-Quantum Hubs",
               desc: "Every data packet transmitted across the VUVU Wireless network is encrypted using PQC-standard lattice algorithms.",
               icon: Cpu
             },
             {
               title: "Zero-Knowledge Sync",
               desc: "Your device preferences and 'Neural ID' are synchronized locally. We never see your biometrics or environment maps.",
               icon: EyeOff
             },
             {
               title: "Decentralized Mesh",
               desc: "By utilizing your local VUVU Core and MinIO clusters, your files remain on-premise while globally accessible to you.",
               icon: Globe
             },
             {
               title: "Energy Traceability",
               desc: "Wireless power transfer logs are anonymized and stored on your hardware. No tracking of your biological presence.",
               icon: Zap
             }
           ].map((item, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.1 * idx }}
               className="p-10 rounded-[40px] bg-white/[0.03] border border-white/5"
             >
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8">
                   <item.icon className="w-5 h-5 text-cyan-500" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-4">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
             </motion.div>
           ))}
        </div>

        <section className="prose prose-invert prose-cyan max-w-none">
           <h2 className="text-3xl font-black italic tracking-tighter mb-10 pb-4 border-b border-white/5 uppercase">Detailed Directives</h2>
           <div className="space-y-12 text-gray-400 leading-relaxed font-light">
              <div className="group">
                 <h4 className="text-white font-bold mb-4 flex items-center gap-3">
                    <span className="text-[10px] font-mono text-cyan-500 bg-cyan-500/10 px-2 py-1 rounded">V-01</span>
                    Neural Data Autonomy
                 </h4>
                 <p>
                    VUVU Wireless products do not upload raw biological sensor data to any centralized cloud. All signal processing for Sound, Vision, and Charging takes place on your local VUVU Core hardware. Any data synchronization between your devices is handled through your authorized Nextcloud Secure Bridge.
                 </p>
              </div>
              <div className="group">
                 <h4 className="text-white font-bold mb-4 flex items-center gap-3">
                    <span className="text-[10px] font-mono text-cyan-500 bg-cyan-500/10 px-2 py-1 rounded">V-02</span>
                    Local Node Governance
                 </h4>
                 <p>
                    Your infrastructure, including MinIO asset storage and LiveKit relay hubs, is provisioned as private instances. User acknowledges that they maintain root control over their credentials. VUVU GLOBAL has no backdoors to your encrypted environment.
                 </p>
              </div>
              <div className="group">
                 <h4 className="text-white font-bold mb-4 flex items-center gap-3">
                    <span className="text-[10px] font-mono text-cyan-500 bg-cyan-500/10 px-2 py-1 rounded">V-03</span>
                    Opt-out Syncing
                 </h4>
                 <p>
                    Users may choose to operate in &apos;Offline Mesh&apos; mode. This disables all outbound synchronization while maintaining full wireless performance in the local environment. No telemetry is collected without explicit neural confirmation.
                 </p>
              </div>
           </div>
        </section>

        <footer className="mt-40 pt-10 border-t border-white/5 text-center">
           <p className="text-[10px] font-mono text-gray-600 tracking-[0.4em] uppercase">VUVU WIRELESS // PRIVACY PROTOCOL 4.0 // 2026</p>
        </footer>
      </main>
    </div>
  );
}
