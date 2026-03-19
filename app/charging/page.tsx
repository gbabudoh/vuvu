import Link from "next/link";
import { ArrowLeft, Zap, Battery, Cpu } from "lucide-react";

export default function ChargingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500/30 font-sans">
      <nav className="border-b border-white/5 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to VUVU
          </Link>
          <div className="text-xl font-bold tracking-tighter text-yellow-500">
            VUVU <span className="text-white">CHARGING</span>
          </div>
          <div className="w-24" />
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 italic">
            Seamless <br />
            <span className="text-yellow-400">Power flow.</span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed font-light">
            VUVU Charging redefines wireless energy transfer. 
            Our proprietary induction clusters align perfectly with your devices, 
            delivering maximum wattage with minimum heat.
          </p>
        </div>

        <section className="mb-32">
           <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
              <div className="inline-flex p-4 rounded-full bg-yellow-500/10 mb-8 border border-yellow-500/20">
                 <Cpu className="text-yellow-500 w-12 h-12" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Intelligent Coil Alignment</h2>
              <p className="text-gray-500 max-w-lg mx-auto mb-10">
                Experience the &quot;X-Ray&quot; view of your charging hub, 
                monitoring efficiency in real-time.
              </p>
           </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
           <ChargingFeature 
             icon={<Zap className="text-yellow-500" />}
             title="Hyper-Efficiency"
             desc="Over 95% energy transfer efficiency, rivaling wired connections."
           />
           <ChargingFeature 
             icon={<Battery className="text-blue-500" />}
             title="Adaptive Wattage"
             desc="Sensors detect device capacity and health, optimizing flow for longevity."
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

interface ChargingFeatureProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

function ChargingFeature({ icon, title, desc }: ChargingFeatureProps) {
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
