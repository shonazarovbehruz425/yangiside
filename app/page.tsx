import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { MetricsGrid } from "@/components/dashboard/MetricsGrid";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { CustomerGrowthChart } from "@/components/dashboard/CustomerGrowthChart";
import { getDashboardData } from "@/lib/stripe";

export const revalidate = 3600;

export default async function DashboardPage() {
  const { metrics, revenue, customers } = await getDashboardData();

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-10 sm:px-8">
      <DashboardHeader />

      <section className="space-y-8">
        <MetricsGrid metrics={metrics} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <RevenueChart data={revenue} />
          <CustomerGrowthChart data={customers} />
        </div>
      </section>

      <footer className="mt-12 border-t border-white/5 pt-6 text-center text-sm text-slate-500">
        Barcha ma'lumotlar shaffof va ochiq · OpenMRR
      </footer>
    </main>
  );
}
