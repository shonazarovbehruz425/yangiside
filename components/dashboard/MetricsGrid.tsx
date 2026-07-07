import { MetricCard } from "./MetricCard";
import { MetricSnapshot } from "@/types";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";
import { DollarSign, TrendingUp, Users, Repeat } from "lucide-react";

export function MetricsGrid({ metrics }: { metrics: MetricSnapshot }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <MetricCard label="MRR (Oylik daromad)" value={formatCurrency(metrics.mrr)} icon={DollarSign} change={8.2} accent="text-indigo-400" />
      <MetricCard label="ARR (Yillik daromad)" value={formatCurrency(metrics.arr, true)} icon={TrendingUp} change={11.5} accent="text-cyan-400" />
      <MetricCard label="Churn Rate" value={formatPercent(metrics.churnRate)} icon={Repeat} change={-0.6} accent="text-rose-400" />
      <MetricCard label="Aktiv mijozlar" value={formatNumber(metrics.activeCustomers)} icon={Users} change={5.4} accent="text-emerald-400" />
    </div>
  );
}
