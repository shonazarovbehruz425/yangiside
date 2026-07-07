"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { formatCurrency } from "@/lib/utils";
import { RevenuePoint } from "@/types";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

export function RevenueChart({ data }: { data: RevenuePoint[] }) {
  return (
    <GlassCard className="col-span-1 lg:col-span-2">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Daromad o'sishi (MRR)</h3>
          <p className="text-sm text-slate-400">Oylik takrorlanuvchi daromad, USD</p>
        </div>
      </div>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="mrrGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#818cf8" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#818cf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="#64748b" fontSize={12} tickLine={false} axisLine={false}
              tickFormatter={(v) => formatCurrency(v, true)}
            />
            <Tooltip
              formatter={(v) => [formatCurrency(v as number), "MRR"]}
              labelStyle={{ color: "#e2e8f0" }}
              itemStyle={{ color: "#818cf8" }}
            />
            <Area
              type="monotone" dataKey="mrr" stroke="#818cf8" strokeWidth={2.5}
              fill="url(#mrrGradient)" animationDuration={1200}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
