import ResellerDashboard from "@/components/reseller/DashboardHero";
import Link from "next/link";
import { ArrowLeft, User, ShieldCheck } from "lucide-react";

export default function ResellerHubPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-cyan-500/30 font-sans">
      <nav className="border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            VUVU Consumer Site
          </Link>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-500">
               <ShieldCheck className="w-4 h-4" />
               Authorized Portal
             </div>
             <div className="h-4 w-px bg-white/10" />
             <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">
               <User className="w-4 h-4" />
               Log Out
             </button>
          </div>
        </div>
      </nav>

      <main>
        <ResellerDashboard />
      </main>

      <footer className="py-20 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-sm text-gray-600">
             VUVU Pro Hub © 2026. Data encrypted with zero-latency protocols.
          </div>
          <div className="flex gap-10 text-xs font-bold uppercase tracking-widest text-gray-600">
            <Link href="#" className="hover:text-white transition-colors">Support</Link>
            <Link href="#" className="hover:text-white transition-colors">API Docs</Link>
            <Link href="#" className="hover:text-white transition-colors">Wholesale Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
