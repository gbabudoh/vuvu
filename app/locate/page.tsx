"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Signal, Package, Search, Navigation, Globe } from "lucide-react";

interface Reseller {
  id: string;
  businessName: string;
  address: string;
  latitude: number;
  longitude: number;
  stockLevel: number;
  distance: number;
}

export default function LocatePage() {
  const [resellers, setResellers] = useState<Reseller[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  // Attempt to get user location on mount
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(coords);
          fetchNearbyResellers(coords.lat, coords.lng);
        },
        (err) => {
          let msg = "Location access denied.";
          switch(err.code) {
            case err.PERMISSION_DENIED:
              msg = "Location permission denied. Please search by city/zip.";
              break;
            case err.POSITION_UNAVAILABLE:
              msg = "Location information is unavailable.";
              break;
            case err.TIMEOUT:
              msg = "The request to get user location timed out.";
              break;
          }
          console.error("Geolocation error:", msg);
          setError(msg);
          // Fallback: fetch default flagship locations
          fetchNearbyResellers(40.7128, -74.0060); // Default to NYC for demo
        }
      );
    } else {
      setError("Geolocation is not supported by this browser.");
      fetchNearbyResellers(40.7128, -74.0060); // Default to NYC for demo
    }
  }, []);

  async function fetchNearbyResellers(lat: number, lng: number) {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch(`/api/resellers/nearby?lat=${lat}&lng=${lng}`);
      if (!resp.ok) throw new Error("Failed to fetch resellers");
      const data = await resp.json();
      setResellers(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to fetch resellers");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-cyan-500/30 font-sans overflow-hidden flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-white/5 bg-black/50 backdrop-blur-xl z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            VUVU Central
          </Link>
          <div className="text-xl font-bold tracking-tighter text-cyan-500">
            VUVU <span className="text-white">PRO-NETWORK</span>
          </div>
          <div className="w-24" />
        </div>
      </nav>

      <div className="flex-1 flex flex-col md:flex-row h-full overflow-hidden">
        {/* Sidebar / List View */}
        <aside className="w-full md:w-[400px] border-r border-white/5 bg-black p-6 overflow-y-auto max-h-[50vh] md:max-h-none">
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight mb-2">Find a Reseller</h1>
            <p className="text-sm text-gray-400">Experience VUVU sound and vision in person.</p>
          </div>

          <div className="flex flex-col gap-4 mb-8">
            <div className="relative text-gray-400">
              <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" />
              <select 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm appearance-none focus:outline-none focus:border-cyan-500/50 transition-colors cursor-pointer"
                defaultValue="US"
              >
                <option value="US">United States</option>
                <option value="UK">United Kingdom</option>
                <option value="DE">Germany</option>
                <option value="FR">France</option>
                <option value="JP">Japan</option>
                <option value="NG">Nigeria</option>
              </select>
            </div>

            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Enter City or Zip Code" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-4">
            {loading && (
              <div className="flex flex-col items-center justify-center py-20 gap-4 opacity-50">
                <div className="w-10 h-10 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
                <p className="text-sm font-mono tracking-widest uppercase">Scanning Pro Network</p>
              </div>
            )}

            {!loading && resellers.length === 0 && !error && (
              <div className="text-center py-20 opacity-30">
                <MapPin className="w-12 h-12 mx-auto mb-4" />
                <p>No resellers found in your immediate area.</p>
              </div>
            )}

            {error && <p className="text-red-400 text-sm text-center py-10">{error}</p>}

            {resellers.map((reseller) => (
              <div 
                key={reseller.id}
                className="group p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-all cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-lg leading-tight group-hover:text-cyan-400 transition-colors">
                    {reseller.businessName}
                  </h3>
                  <span className="text-xs font-mono text-cyan-500 bg-cyan-500/10 px-2 py-1 rounded">
                    {reseller.distance.toFixed(1)}km
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                  {reseller.address}
                </p>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Package className="w-3 h-3" />
                    <span className="text-white">{reseller.stockLevel}+ units</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Signal className="w-3 h-3" />
                    <span className="text-green-500">Live Demo</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Map Placeholder Area */}
        <div className="flex-1 bg-[#050505] relative overflow-hidden group">
          {/* Grid Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:40px_40px] opacity-50" />
          
          {/* Decorative Map Graphics */}
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="relative">
                <div className="w-[500px] h-[500px] rounded-full border border-cyan-500/10 animate-[ping_10s_linear_infinite]" />
                <div className="absolute inset-0 w-[500px] h-[500px] rounded-full border border-cyan-500/5 scale-150 animate-[ping_15s_linear_infinite]" />
                
                {userLocation && (
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                      <div className="w-4 h-4 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(6,182,212,0.5)]" />
                      <div className="mt-4 px-3 py-1 bg-black/80 border border-white/10 rounded-full text-[10px] font-mono whitespace-nowrap backdrop-blur-md">
                         YOU.LOCAL_SIGNAL
                      </div>
                   </div>
                )}
             </div>
          </div>

          {/* Controls UI Overlay */}
          <div className="absolute bottom-10 right-10 flex flex-col gap-4">
             <button className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-colors backdrop-blur-md">
                <Navigation className="w-5 h-5" />
             </button>
             <div className="flex flex-col bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
                <button className="w-12 h-12 flex items-center justify-center hover:bg-white/10 transition-colors border-b border-white/5">+</button>
                <button className="w-12 h-12 flex items-center justify-center hover:bg-white/10 transition-colors">-</button>
             </div>
          </div>

          <div className="absolute top-10 right-10 p-6 bg-black/60 border border-white/5 rounded-3xl backdrop-blur-xl max-w-xs transition-transform group-hover:translate-x-2">
             <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <p className="text-xs font-mono uppercase tracking-widest text-gray-400">Signal Relay Status</p>
             </div>
             <p className="text-sm font-light leading-relaxed text-gray-300">
                Connected to the VUVU Mesh. Real-time inventory verified across 2,404 authorized hubs.
             </p>
          </div>
        </div>
      </div>

      <footer className="relative z-50 border-t border-white/5 py-12 px-6 bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xs text-gray-500 font-mono uppercase tracking-[0.2em]">
            VUVU Mesh Locator © 2026. Global Node Verification Active.
          </div>
          <div className="flex gap-10 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500">
            <Link href="/privacy" className="hover:text-cyan-500 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-cyan-500 transition-colors">Terms</Link>
            <Link href="/certification" className="hover:text-cyan-500 transition-colors">Certification</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
