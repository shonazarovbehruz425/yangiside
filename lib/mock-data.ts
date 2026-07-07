import { DashboardData, RevenuePoint, CustomerPoint } from "@/types";

const MONTHS = ["Yan", "Fev", "Mar", "Apr", "May", "Iyn", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"];

const revenue: RevenuePoint[] = MONTHS.map((month, i) => {
  const base = 4200 + i * 1350 + Math.round(Math.sin(i) * 400);
  const newMrr = 850 + Math.round(Math.random() * 600) + i * 40;
  const churnedMrr = 180 + Math.round(Math.random() * 220);
  return { month, mrr: base, newMrr, churnedMrr };
});

const customers: CustomerPoint[] = MONTHS.map((month, i) => ({
  month,
  active: 120 + i * 38 + Math.round(Math.random() * 20),
  churned: 4 + Math.round(Math.random() * 9),
}));

const lastMrr = revenue[revenue.length - 1].mrr;
const prevMrr = revenue[revenue.length - 2].mrr;
const lastActive = customers[customers.length - 1].active;

export const mockDashboardData: DashboardData = {
  metrics: {
    mrr: lastMrr,
    arr: lastMrr * 12,
    churnRate: 2.4,
    activeCustomers: lastActive,
    ltv: Math.round((lastMrr / lastActive) / (2.4 / 100)),
    netNewMrr: lastMrr - prevMrr,
  },
  revenue,
  customers,
};
