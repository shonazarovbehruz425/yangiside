import Stripe from "stripe";
import { calculateMetrics } from "./metrics";
import { mockDashboardData } from "./mock-data";
import { DashboardData } from "@/types";

const stripeKey = process.env.STRIPE_SECRET_KEY;
const hasValidKey = stripeKey && stripeKey !== "sk_test_..." && stripeKey.startsWith("sk_");

const stripe = hasValidKey ? new Stripe(stripeKey, { apiVersion: "2026-06-24.dahlia" }) : null;

export async function getDashboardData(): Promise<DashboardData> {
  if (!stripe) {
    return mockDashboardData;
  }

  const subscriptions: { amountMonthly: number }[] = [];
  for await (const sub of stripe.subscriptions.list({ status: "active", limit: 100 })) {
    const item = sub.items.data[0];
    const unit = item?.price.unit_amount ?? 0;
    const interval = item?.price.recurring?.interval;
    const monthly = interval === "year" ? unit / 12 : unit;
    subscriptions.push({ amountMonthly: monthly / 100 });
  }

  const metrics = calculateMetrics(subscriptions, 0, subscriptions.length);

  return {
    metrics: { ...mockDashboardData.metrics, ...metrics },
    revenue: mockDashboardData.revenue,
    customers: mockDashboardData.customers,
  };
}
