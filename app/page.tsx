import Link from "next/link";
import { ArrowRight, MapPin, Zap, Radio, Signal, Monitor } from "lucide-react";
import EnergyVisualizer from "@/components/interactive/EnergyMesh";
import VisionSync from "@/components/interactive/VisionSync";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white selection:bg-cyan-500/30 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tighter">
            VUVU <span className="text-cyan-500">WIRELESS</span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-400">
            <Link href="/sound" className="hover:text-white transition-colors">Sound</Link>
            <Link href="/vision" className="hover:text-white transition-colors">Vision</Link>
            <Link href="/charging" className="hover:text-white transition-colors">Charging</Link>
            <Link href="/energy" className="hover:text-white transition-colors">Energy</Link>
          </div>
          <Link 
            href="/reseller-hub" 
            className="text-xs font-bold tracking-widest uppercase border border-white/10 px-5 py-2 rounded-full hover:bg-white/5 transition-colors"
          >
            Pro Portal
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full -z-10" />
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-10 leading-[0.9]">
            The Standard for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 italic">
              Invisible Power
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-400 mb-12">
            Pivoting from hardware to high-availability connectivity. 
            VUVU Wireless is ready, reliable, and available through 
            global DTC and verified B2B partners.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              href="/shop" 
              className="group h-14 px-10 rounded-full bg-white text-black font-bold flex items-center gap-2 hover:bg-cyan-400 transition-all"
            >
              Shop VUVU Direct
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/locate" 
              className="h-14 px-10 rounded-full border border-white/10 hover:bg-white/5 font-bold flex items-center gap-2 transition-all"
            >
              <MapPin className="w-4 h-4 text-cyan-500" />
              Locate a Reseller
            </Link>
          </div>
        </div>
      </section>

      {/* The Four Pillars */}
      <section className="py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Energy Pillar Interactivity */}
            <div className="md:col-span-2 mb-12">
               <EnergyVisualizer />
            </div>

            <FeatureCard 
              icon={<Signal className="text-cyan-500" />}
              title="Sound"
              desc="Sonic Environment Simulator: 3D audio mapping for any geometry."
              link="/sound"
            />
            <FeatureCard 
              icon={<Monitor className="text-blue-500" />}
              title="Vision"
              desc="4K Stream Simulator: Zero-lag compression-less data transfer."
              link="/vision"
            />
            <FeatureCard 
              icon={<Zap className="text-yellow-500" />}
              title="Charging"
              desc="Efficiency Calculator: Real-time Qi protocol performance metrics."
              link="/charging"
            />
            <FeatureCard 
              icon={<Radio className="text-green-500" />}
              title="Energy"
              desc="Eco-Flow Map: Solid-state wireless energy distribution."
              link="/energy"
            />
          </div>
        </div>
      </section>

      {/* Vision Sync Demo */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl font-bold tracking-tighter mb-4">Real-Time Clarity</h2>
            <p className="text-gray-500">Slide to compare legacy wireless latency against VUVU Vision standards.</p>
          </div>
          <VisionSync />
        </div>
      </section>

      {/* Reseller Call to Action */}
      <section className="py-32 border-t border-white/5 bg-gradient-to-b from-black to-[#0a0a0a]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-10">
            <Radio className="w-3 h-3" />
            Partner Network
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8 leading-tight">
            VUVU Ecosystem for Partners. <br />
            Global fulfillment at scale.
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light">
            authorized resellers gain instant access to real-time inventory syncing, 
            4K digital asset vaults, and bulk fulfillment APIs.
          </p>
          <Link 
            href="/reseller-hub" 
            className="inline-flex h-14 px-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 font-bold items-center gap-3 transition-all"
          >
            Access Pro Portal
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-sm text-gray-500">
            © 2026 VUVU Wireless. All rights reserved.
          </div>
          <div className="flex gap-10 text-xs font-bold uppercase tracking-widest text-gray-500">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/certification" className="hover:text-white transition-colors">Certification</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  link: string;
}

function FeatureCard({ icon, title, desc, link }: FeatureCardProps) {
  return (
    <Link 
      href={link}
      className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-500/50 hover:bg-white/10 transition-all"
    >
      <div className="mb-6 bg-black w-12 h-12 rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-cyan-500 group-hover:text-black transition-all">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </Link>
  );
}
