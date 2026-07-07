export interface MetricSnapshot {
  mrr: number;
  arr: number;
  churnRate: number;
  activeCustomers: number;
  ltv: number;
  netNewMrr: number;
}

export interface RevenuePoint {
  month: string;
  mrr: number;
  newMrr: number;
  churnedMrr: number;
}

export interface CustomerPoint {
  month: string;
  active: number;
  churned: number;
}

export interface DashboardData {
  metrics: MetricSnapshot;
  revenue: RevenuePoint[];
  customers: CustomerPoint[];
}
