import { MetricSnapshot, RevenuePoint } from "@/types";

export function calculateMetrics(
  activeSubscriptions: { amountMonthly: number }[],
  churnedThisMonth: number,
  activeAtStart: number
): MetricSnapshot {
  const mrr = activeSubscriptions.reduce((sum, s) => sum + s.amountMonthly, 0);
  const arr = mrr * 12;
  const activeCustomers = activeSubscriptions.length;

  const churnRate = activeAtStart > 0 ? (churnedThisMonth / activeAtStart) * 100 : 0;
  const arpu = activeCustomers > 0 ? mrr / activeCustomers : 0;
  const ltv = churnRate > 0 ? Math.round(arpu / (churnRate / 100)) : 0;

  return { mrr, arr, churnRate, activeCustomers, ltv, netNewMrr: 0 };
}

export function calcGrowthPercent(series: RevenuePoint[]): number {
  if (series.length < 2) return 0;
  const last = series[series.length - 1].mrr;
  const prev = series[series.length - 2].mrr;
  return prev > 0 ? ((last - prev) / prev) * 100 : 0;
}
