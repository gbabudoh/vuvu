"use client";

import { useState } from "react";
import { Signal, Package, MapPin } from "lucide-react";

export default function ResellerDashboard() {
  const [isLive, setIsLive] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8 font-sans">
      {/* Header Area */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter">
            VUVU <span className="text-cyan-500">PRO HUB</span>
          </h1>
          <p className="text-gray-400">Partner: ElectraTech Global (ID: 8829)</p>
        </div>

        {/* LiveKit Broadcast Toggle */}
        <div
          className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
            isLive
              ? "border-red-500/50 bg-red-500/10"
              : "border-gray-800 bg-white/5"
          }`}
        >
          <div className="text-right">
            <p className="text-xs font-mono uppercase tracking-widest text-gray-400">
              Live Demo Status
            </p>
            <p
              className={`font-bold transition-colors ${
                isLive ? "text-red-500" : "text-gray-500"
              }`}
            >
              {isLive ? "BROADCASTING TO MAP" : "OFFLINE"}
            </p>
          </div>
          <button
            onClick={() => setIsLive(!isLive)}
            className={`w-14 h-8 rounded-full relative transition-colors ${
              isLive ? "bg-red-600" : "bg-gray-700"
            }`}
          >
            <div
              className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
                isLive ? "left-7" : "left-1"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatCard
          icon={<Signal className="w-6 h-6" />}
          label="Local Signal Strength"
          value="98%"
          detail="Optimal Mesh Coverage"
        />
        <StatCard
          icon={<Package className="w-6 h-6" />}
          label="Total Stock Units"
          value="1,204"
          detail="Across 4 categories"
        />
        <StatCard
          icon={<MapPin className="w-6 h-6" />}
          label="Customer Impressions"
          value="4.2k"
          detail="Last 24 hours"
        />
      </div>

      {/* Inventory Table Placeholder */}
      <div className="bg-white/5 border border-gray-800 rounded-3xl p-8 backdrop-blur-sm">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Package className="w-5 h-5 text-cyan-500" />
          Device Inventory Management
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-sm">
                <th className="pb-4 font-medium">Product</th>
                <th className="pb-4 font-medium">Stock Level</th>
                <th className="pb-4 font-medium">Demand Heat</th>
                <th className="pb-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <InventoryRow name="VUVU Aura (Sound)" stock={14} demand="High (Local)" demandColor="text-red-400" />
              <InventoryRow name="VUVU Lens (Vision)" stock={2} demand="Critical" demandColor="text-orange-400" />
              <InventoryRow name="VUVU Cell (Energy)" stock={45} demand="Stable" demandColor="text-green-400" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  detail: string;
}

function StatCard({ icon, label, value, detail }: StatCardProps) {
  return (
    <div className="bg-white/5 border border-gray-800 p-6 rounded-3xl hover:border-cyan-500/50 transition-all group overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        {icon}
      </div>
      <div className="text-cyan-500 mb-4 group-hover:scale-110 transition-transform origin-left">
        {icon}
      </div>
      <p className="text-gray-400 text-sm">{label}</p>
      <p className="text-3xl font-bold my-1">{value}</p>
      <p className="text-xs text-gray-500">{detail}</p>
    </div>
  );
}

interface InventoryRowProps {
  name: string;
  stock: number;
  demand: string;
  demandColor: string;
}

function InventoryRow({ name, stock, demand, demandColor }: InventoryRowProps) {
  return (
    <tr className="border-b border-gray-800/50 hover:bg-white/5 transition-colors">
      <td className="py-4 font-medium">{name}</td>
      <td className="py-4">
        <span className={`px-2 py-1 rounded text-xs ${stock < 5 ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
          {stock} Units
        </span>
      </td>
      <td className={`py-4 ${demandColor}`}>{demand}</td>
      <td className="py-4 text-right">
        <button className="text-cyan-500 hover:text-cyan-400 font-medium transition-colors">
          Manage
        </button>
      </td>
    </tr>
  );
}
