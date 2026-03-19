import EnergyVisualizer from "@/components/interactive/EnergyMesh";
import Link from "next/link";
import { ArrowLeft, Zap, Shield, Globe } from "lucide-react";

export default function EnergyPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500/30 font-sans">
      <nav className="border-b border-white/5 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to VUVU
          </Link>
          <div className="text-xl font-bold tracking-tighter">
            VUVU <span className="text-cyan-500">ENERGY</span>
          </div>
          <div className="w-24" /> {/* Spacer */}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-3xl mb-20">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 italic">
            Invisible Power <br />
            <span className="text-cyan-400">Distribution.</span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed font-light">
            VUVU Energy is more than a battery. It&apos;s an intelligent mesh grid 
            that wirelessly distributes power across your entire high-tech ecosystem 
            with 99.9% transmission efficiency.
          </p>
        </div>

        <div className="mb-32">
          <EnergyVisualizer />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          <InfoCard 
            icon={<Zap className="text-yellow-500" />}
            title="Lossless Transfer"
            desc="Solid-state wireless coils ensure energy reaches your peripherals without the heat or loss of standard induction."
          />
          <InfoCard 
            icon={<Shield className="text-cyan-500" />}
            title="Safe-Wave Tech"
            desc="Our proprietary frequency ensures 100% safety for humans and pets, utilizing targeted directional charging."
          />
          <InfoCard 
            icon={<Globe className="text-green-500" />}
            title="Eco-Mesh Network"
            desc="Every device acts as a relay, creating a sustainable power web that optimizes based on usage patterns."
          />
        </div>

        <section className="bg-white/5 border border-white/10 rounded-[2rem] p-12 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Power Your Grid?</h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">
            Order a VUVU Energy Hub directly or consult with a 
            certified reseller for custom enterprise installations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              href="/shop" 
              className="h-14 px-10 rounded-full bg-white text-black font-bold flex items-center gap-2 hover:bg-cyan-400 transition-all"
            >
              Order Direct
            </Link>
            <Link 
              href="/locate" 
              className="h-14 px-10 rounded-full border border-white/10 hover:bg-white/5 text-white font-bold flex items-center gap-2 transition-all"
            >
              Find Near Me
            </Link>
          </div>
        </section>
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

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

function InfoCard({ icon, title, desc }: InfoCardProps) {
  return (
    <div className="p-8 rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent">
      <div className="mb-6">{icon}</div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
