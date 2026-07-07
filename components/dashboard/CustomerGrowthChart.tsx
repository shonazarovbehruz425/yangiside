"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { CustomerPoint } from "@/types";
import {
  Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

export function CustomerGrowthChart({ data }: { data: CustomerPoint[] }) {
  return (
    <GlassCard>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white">Foydalanuvchilar o'sishi</h3>
        <p className="text-sm text-slate-400">Aktiv mijozlar soni</p>
      </div>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#0891b2" stopOpacity={0.5} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              formatter={(v) => [v, "Aktiv mijozlar"]}
              labelStyle={{ color: "#e2e8f0" }}
              cursor={{ fill: "rgba(255,255,255,0.04)" }}
            />
            <Bar dataKey="active" fill="url(#barGradient)" radius={[6, 6, 0, 0]} animationDuration={1000} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
