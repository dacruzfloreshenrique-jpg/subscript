import AnimatedMoney from "./AnimatedMoney";
import { calculateDailyCost } from "../lib/calculations";

interface CostOverviewProps {
  totalMonthlyCents: number;
  totalYearlyCents: number;
  subscriptionCount: number;
}

export default function CostOverview({
  totalMonthlyCents,
  totalYearlyCents,
  subscriptionCount,
}: CostOverviewProps) {
  const dailyCents = calculateDailyCost(totalYearlyCents);

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-pine-850/90 shadow-card">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint-400/45 to-transparent" />
      <div className="p-6 sm:p-7">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-mist-500">
          Your subscription cost
        </p>

        <p className="mt-3 font-display text-[2.9rem] font-bold leading-none tracking-tight text-mist-50 sm:text-[3.3rem]">
          <AnimatedMoney cents={totalMonthlyCents} />
        </p>
        <p className="mt-1.5 text-sm font-medium text-mist-500">per month</p>

        <div className="mt-6 divide-y divide-white/[0.06] border-t border-white/[0.06]">
          <div className="flex items-center justify-between py-3.5">
            <span className="text-sm text-mist-400">Per year</span>
            <span className="font-display text-xl font-semibold text-mint-300">
              <AnimatedMoney cents={totalYearlyCents} />
            </span>
          </div>
          <div className="flex items-center justify-between py-3.5">
            <span className="text-sm text-mist-400">Per day</span>
            <span className="font-display text-xl font-semibold text-mist-100">
              <AnimatedMoney cents={dailyCents} />
            </span>
          </div>
          <div className="flex items-center justify-between py-3.5">
            <span className="text-sm text-mist-400">Subscriptions</span>
            <span className="font-display text-xl font-semibold text-mist-100 tabular">
              {subscriptionCount}
            </span>
          </div>
        </div>

        <p className="mt-4 font-mono text-[10px] leading-relaxed tracking-wide text-mist-600">
          DAILY = YEARLY ÷ 365 · YEARLY BILLS ARE PRORATED TO MONTHS
        </p>
      </div>
    </div>
  );
}
