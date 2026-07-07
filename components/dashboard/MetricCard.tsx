import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import { ArrowDownRight, ArrowUpRight, LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  change?: number;
  accent?: string;
}

export function MetricCard({ label, value, icon: Icon, change, accent = "text-indigo-400" }: MetricCardProps) {
  const isPositive = (change ?? 0) >= 0;

  return (
    <GlassCard hover>
      <div className="flex items-start justify-between">
        <div className={cn("rounded-xl bg-white/5 p-2.5", accent)}>
          <Icon className="h-5 w-5" />
        </div>
        {typeof change === "number" && (
          <span
            className={cn(
              "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
              isPositive ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
            )}
          >
            {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {Math.abs(change).toFixed(1)}%
          </span>
        )}
      </div>
      <p className="mt-4 text-sm text-slate-400">{label}</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight text-white">{value}</p>
    </GlassCard>
  );
}
