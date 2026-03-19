import VisionSync from "@/components/interactive/VisionSync";
import Link from "next/link";
import { ArrowLeft, Monitor, Layers, Zap } from "lucide-react";

export default function VisionPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500/30 font-sans">
      <nav className="border-b border-white/5 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to VUVU
          </Link>
          <div className="text-xl font-bold tracking-tighter text-blue-500">
            VUVU <span className="text-white">VISION</span>
          </div>
          <div className="w-24" /> {/* Spacer */}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent italic">
            8K Uncompressed. <br />
            Zero Compromise.
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed font-light">
            VUVU Vision defies the standard laws of wireless data. 
            By utilizing our proprietary zero-latency protocol, 
            we stream raw, high-bitrate video with perfect synchronization. 
          </p>
        </div>

        <section className="mb-32">
          <div className="mb-10 flex items-center gap-4 border-b border-white/5 pb-4">
             <div className="text-xs font-mono text-blue-500 font-bold tracking-widest uppercase">
               Performance Simulation
             </div>
             <div className="h-px flex-1 bg-white/5" />
          </div>
          <VisionSync />
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-32">
           <VisionFeature 
             icon={<Monitor className="text-blue-500" />}
             title="Pixel-Perfect Sync"
             desc="Frame-accurate timing ensures zero drift between audio and video across the entire mesh."
           />
           <VisionFeature 
             icon={<Layers className="text-cyan-500" />}
             title="High-Bandwidth"
             desc="Proprietary V-Mesh protocol handles 100+ Gbps for uncompressed 8K visual fidelity."
           />
           <VisionFeature 
             icon={<Zap className="text-yellow-500" />}
             title="Zero Interference"
             desc="Intelligent beam-steering avoids signal noise from other devices and physical obstacles."
           />
        </div>

        <div className="text-center p-20 rounded-[3rem] bg-gradient-to-b from-blue-500/10 to-transparent border border-blue-500/10">
          <h2 className="text-4xl font-bold mb-6">Experience the Difference.</h2>
          <p className="text-gray-400 max-w-lg mx-auto mb-10">
            Witness VUVU Vision in person at one of our certified reseller demo floors.
          </p>
          <Link 
            href="/locate" 
            className="h-14 px-10 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold inline-flex items-center transition-all"
          >
            Locate Authorised Partner
          </Link>
        </div>
      </main>

      <footer className="py-20 border-t border-white/5 bg-black/20 backdrop-blur-3xl">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-sm text-gray-500 font-mono tracking-wider">
            VUVU WIRELESS © 2026. ALL NODES SYNCED.
          </div>
          <div className="flex gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
            <Link href="/privacy" className="hover:text-cyan-500 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-cyan-500 transition-colors">Terms</Link>
            <Link href="/certification" className="hover:text-cyan-500 transition-colors">Certification</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

interface VisionFeatureProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

function VisionFeature({ icon, title, desc }: VisionFeatureProps) {
  return (
    <div className="bg-white/5 p-8 rounded-3xl border border-white/10 group hover:border-blue-500/50 transition-all">
       <div className="mb-6 group-hover:scale-110 transition-transform origin-left">{icon}</div>
       <h3 className="text-xl font-bold mb-3">{title}</h3>
       <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
