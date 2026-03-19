"use client";

import { useState } from "react";
import { useHasMounted } from "@/lib/hooks";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { 
  ArrowLeft, 
  ShoppingCart, 
  Zap, 
  Eye, 
  Volume2, 
  Battery, 
  Plus, 
  Check, 
  ShieldCheck, 
  CreditCard,
  Wifi,
  Cpu,
  LucideIcon
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  icon: LucideIcon;
  color: string;
}

const PRODUCTS: Product[] = [
  {
    id: "sound-1",
    name: "Vuvu Aura",
    category: "SOUND",
    price: 499,
    description: "Neural-linked spatial audio with zero-latency wireless mesh.",
    icon: Volume2,
    color: "cyan"
  },
  {
    id: "vision-1",
    name: "Vuvu Sight",
    category: "VISION",
    price: 899,
    description: "8K micro-LED display with integrated neural upscaling.",
    icon: Eye,
    color: "purple"
  },
  {
    id: "charging-1",
    name: "Vuvu Flow",
    category: "CHARGING",
    price: 249,
    description: "Multi-device resonant induction with 98% efficiency.",
    icon: Battery,
    color: "green"
  },
  {
    id: "energy-1",
    name: "Vuvu Core",
    category: "ENERGY",
    price: 1299,
    description: "House-wide wireless power relay and decentralized storage.",
    icon: Zap,
    color: "orange"
  }
];

export default function ShopPage() {
  const [cart, setCart] = useState<string[]>([]);
  const [checkingOut, setCheckingOut] = useState(false);
  const [syncStatus, setSyncStatus] = useState("IDLE");
  const isMounted = useHasMounted();

  const toggleToCart = (id: string) => {
    if (cart.includes(id)) {
      setCart(cart.filter(item => item !== id));
    } else {
      setSyncStatus("SYNCING");
      setTimeout(() => {
        setCart([...cart, id]);
        setSyncStatus("IDLE");
      }, 800);
    }
  };

  const totalPrice = cart.reduce((acc, id) => {
    const product = PRODUCTS.find(p => p.id === id);
    return acc + (product?.price || 0);
  }, 0);

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-cyan-500/30 overflow-x-hidden font-sans">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-purple-500/10 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 border-b border-white/5 bg-black/40 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            VUVU Central
          </Link>
          <div className="text-2xl font-bold tracking-tighter flex items-center gap-3">
            <Cpu className="w-6 h-6 text-cyan-500" />
            ECOSYSTEM <span className="text-gray-500">SYNC</span>
          </div>
          <div className="relative group cursor-pointer" onClick={() => setCheckingOut(true)}>
            <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="relative bg-black/80 border border-white/10 px-4 py-2 rounded-full flex items-center gap-3">
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm font-mono tracking-widest">{cart.length} UNITS</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <header className="mb-20 text-center max-w-2xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono tracking-[0.2em] uppercase mb-6"
          >
            <Wifi className="w-3 h-3 animate-pulse" /> Global Neural Mesh Active
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl font-black tracking-tighter mb-6 leading-[0.9]"
          >
            Build Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40 italic">Wireless Core</span>
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="text-gray-400 font-light"
          >
            Select components to sync with your environment. High-efficiency mesh integration happens instantly upon activation.
          </motion.p>
        </header>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {PRODUCTS.map((product, idx) => (
            <motion.div
              layoutId={product.id}
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="group relative p-8 rounded-[40px] bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all duration-500 hover:shadow-[0_0_50px_rgba(255,255,255,0.05)] cursor-pointer overflow-hidden"
              onClick={() => toggleToCart(product.id)}
            >
              {/* Product Background Glow */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-${product.color}-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity`} />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500">
                  <product.icon className="w-6 h-6 text-white group-hover:text-cyan-400 transition-colors" />
                </div>
                
                <h3 className="text-2xl font-bold tracking-tight mb-2">{product.name}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-8 h-12 overflow-hidden">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto">
                   <div className="text-xl font-mono text-cyan-500 font-bold">${product.price}</div>
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${cart.includes(product.id) ? 'bg-cyan-500 text-black shadow-[0_0_20px_rgba(6,182,212,0.4)]' : 'bg-white/5 border border-white/10'}`}>
                      {cart.includes(product.id) ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                   </div>
                </div>
              </div>

              {/* Syncing Overlay */}
              <AnimatePresence>
                {syncStatus === "SYNCING" && !cart.includes(product.id) && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center z-20"
                  >
                    <div className="w-8 h-8 border-2 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin mb-4" />
                    <span className="text-[10px] font-mono tracking-widest text-cyan-500 uppercase">Mesh Linking</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Floating Checkout Trigger */}
        <AnimatePresence>
          {cart.length > 0 && !checkingOut && (
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 px-10 py-6 bg-white/10 backdrop-blur-3xl border border-white/10 rounded-[40px] shadow-[0_30px_100px_rgba(0,0,0,0.5)] flex items-center gap-10"
            >
              <div>
                <p className="text-[10px] font-mono tracking-widest text-gray-400 uppercase mb-1">Ecosystem Total</p>
                <p className="text-3xl font-black italic tracking-tighter">${totalPrice}</p>
              </div>
              <button 
                onClick={() => setCheckingOut(true)}
                className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform active:scale-95 flex items-center gap-3"
              >
                Sync All <ShoppingCart className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Immersive Checkout Overlay */}
        <AnimatePresence>
           {checkingOut && (
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-6"
             >
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="max-w-xl w-full"
                >
                   <div className="flex justify-between items-center mb-12">
                      <h2 className="text-4xl font-black tracking-tighter italic">Checkout / Sync</h2>
                      <button onClick={() => setCheckingOut(false)} className="text-gray-500 hover:text-white">Cancel</button>
                   </div>

                   <div className="space-y-4 mb-12 max-h-[40vh] overflow-y-auto px-2">
                       {cart.map(id => {
                         const product = PRODUCTS.find(p => p.id === id);
                         return (
                           <div key={id} className="p-6 bg-white/5 border border-white/5 rounded-3xl flex justify-between items-center group">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                                  {product && <product.icon className="w-5 h-5" />}
                                </div>
                                <div>
                                   <div className="font-bold">{product?.name}</div>
                                   <div className="text-[10px] font-mono text-cyan-500">SYNC_READY://PROD_{id}</div>
                                </div>
                              </div>
                              <div className="font-mono font-bold">${product?.price}</div>
                           </div>
                         );
                       })}
                   </div>

                   <div className="p-10 rounded-[50px] bg-white text-black">
                      <div className="flex justify-between items-center mb-8">
                         <div className="text-sm font-bold uppercase tracking-widest text-black/50">Final Ecosystem Tally</div>
                         <div className="text-4xl font-black italic tracking-tighter">${totalPrice}</div>
                      </div>

                      <div className="space-y-4 mb-10">
                         <div className="flex items-center gap-4 p-4 border border-black/10 rounded-2xl">
                            <CreditCard className="w-5 h-5 opacity-50" />
                            <div className="text-sm font-medium">Auto-Billing Neural ID (V-0402)</div>
                            <ShieldCheck className="ml-auto w-5 h-5 text-green-600" />
                         </div>
                      </div>

                      <button className="w-full py-6 bg-black text-white font-black text-lg rounded-[2.5rem] flex items-center justify-center gap-4 hover:tracking-[0.2em] transition-all">
                        INITIATE WIRELESS SYNC <Check className="w-5 h-5" />
                      </button>
                   </div>
                </motion.div>
             </motion.div>
           )}
        </AnimatePresence>
      </main>

      {/* Footer Branding */}
      <footer className="relative z-10 border-t border-white/5 py-24 px-6 mt-32 bg-black/20 backdrop-blur-3xl">
         <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
               <div className="col-span-1 md:col-span-2">
                  <div className="font-bold tracking-tighter text-3xl mb-6">VUVU <span className="text-gray-600 font-light italic">WIRELESS</span></div>
                  <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
                     The world&apos;s first decentralized neural power mesh. Zero latency. Zero limits. Fully synchronized ecosystems for the modern biological interface.
                  </p>
               </div>
               <div>
                  <h4 className="text-[10px] font-mono tracking-[0.2em] text-cyan-500 uppercase mb-6">Legal Sync</h4>
                  <div className="flex flex-col gap-4 text-sm text-gray-400">
                     <Link href="/privacy" className="hover:text-white transition-colors w-fit">Privacy Protocol</Link>
                     <Link href="/terms" className="hover:text-white transition-colors w-fit">Terms of Service</Link>
                     <Link href="/certification" className="hover:text-white transition-colors w-fit">Neural Certification</Link>
                  </div>
               </div>
               <div>
                  <h4 className="text-[10px] font-mono tracking-[0.2em] text-cyan-500 uppercase mb-6">Node Status</h4>
                  <div className="flex flex-col gap-4 text-xs font-mono text-gray-500 uppercase tracking-widest">
                     <div className="flex items-center gap-2"><div className="w-1 h-1 bg-green-500 rounded-full" /> Nextcloud: Syncing</div>
                     <div className="flex items-center gap-2"><div className="w-1 h-1 bg-green-500 rounded-full" /> Minio: Online</div>
                     <div className="flex items-center gap-2"><div className="w-1 h-1 bg-cyan-500 rounded-full animate-pulse" /> PQC: Encrypted</div>
                  </div>
               </div>
            </div>
            
            <div className="pt-10 border-t border-white/5 flex flex-col md:row justify-between items-center gap-6">
               <p className="text-[10px] text-gray-600 font-mono tracking-[0.3em] uppercase">© 2026 VUVU GLOBAL ECOSYSTEM. ALL NODES SYNCED.</p>
               <div className="flex gap-8 opacity-20 hover:opacity-100 transition-opacity">
                  <div className="w-5 h-5 bg-white rounded-full" />
                  <div className="w-5 h-5 bg-white/20 rounded-full" />
                  <div className="w-5 h-5 bg-white/20 rounded-full" />
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
}
