import VuvuLiveDemo from "@/components/interactive/VuvuLiveDemo";
import Link from "next/link";
import { ArrowLeft, Volume2, Mic2, Radio } from "lucide-react";

export default function SoundPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500/30 font-sans">
      <nav className="border-b border-white/5 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to VUVU
          </Link>
          <div className="text-xl font-bold tracking-tighter text-cyan-500">
            VUVU <span className="text-white">SOUND</span>
          </div>
          <div className="w-24" />
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 italic">
            Sonic <br />
            <span className="text-cyan-400">Immersion.</span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed font-light">
            VUVU Sound utilizes spatial beamforming technology to map audio 
            directly to your room&apos;s geometry. Experience high-fidelity 
            wireless audio without the lag of traditional protocols.
          </p>
        </div>

        <section className="mb-32">
          <div className="mb-6 flex items-center gap-2 text-red-500 animate-pulse">
            <Radio className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">Live Experience Room</span>
          </div>
          <VuvuLiveDemo roomId="vuvu-sound-demo" />
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-32">
           <SoundFeature 
             icon={<Volume2 className="text-cyan-500" />}
             title="Spatial Beamforming"
             desc="Audio waves that track your movement, ensuring the sweet spot follows you everywhere."
           />
           <SoundFeature 
             icon={<Mic2 className="text-blue-500" />}
             title="Zero-Latency Monitoring"
             desc="Pro-grade wireless monitoring with less than 5ms of total system delay."
           />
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

interface SoundFeatureProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

function SoundFeature({ icon, title, desc }: SoundFeatureProps) {
  return (
    <div className="bg-white/5 p-8 rounded-3xl border border-white/10 flex gap-6">
       <div className="shrink-0">{icon}</div>
       <div>
         <h3 className="text-xl font-bold mb-2">{title}</h3>
         <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
       </div>
    </div>
  );
}
