import type { Subscription } from "../types/subscription";
import { CATEGORY_MAP } from "../types/subscription";
import { calculateCategoryTotals, calculateTotalYearlyCost } from "../lib/calculations";
import { formatMoney } from "../lib/format";
import Reveal from "./Reveal";
import { CategoryIcon } from "./icons";

interface CategoryBreakdownProps {
  subscriptions: Subscription[];
}

export default function CategoryBreakdown({ subscriptions }: CategoryBreakdownProps) {
  const totals = calculateCategoryTotals(subscriptions);
  const totalYearly = Math.max(1, calculateTotalYearlyCost(subscriptions));
  const maxYearly = Math.max(1, ...totals.map((t) => t.yearlyCents));

  return (
    <div
      className="rounded-xl border border-white/[0.07] bg-pine-850/70 p-5 sm:p-6"
      aria-labelledby="category-breakdown-title"
    >
      <h2
        id="category-breakdown-title"
        className="font-display text-xl font-bold tracking-tight text-mist-50 sm:text-2xl"
      >
        Your spending by category
      </h2>
      <p className="mt-1 text-sm text-mist-500">Grouped yearly totals</p>

      <ul className="mt-4 divide-y divide-white/[0.05]">
        {totals.map((total, i) => {
          const meta = CATEGORY_MAP[total.category];
          const pctOfTotal = Math.round((total.yearlyCents / totalYearly) * 100);
          const widthPct = (total.yearlyCents / maxYearly) * 100;
          return (
            <li key={total.category} className="py-4 first:pt-2 last:pb-1">
              <Reveal delay={i * 70}>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md"
                      style={{ background: `${meta.color}1a`, color: meta.color }}
                      aria-hidden="true"
                    >
                      <CategoryIcon category={total.category} size={15} />
                    </span>
                    <span className="truncate text-[15px] font-semibold text-mist-100">
                      {meta.label}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-mist-600 tabular">
                      {pctOfTotal}%
                    </span>
                  </span>
                  <span className="shrink-0 text-sm text-mist-300">
                    <strong className="font-display text-[15px] font-bold text-mist-50 tabular">
                      {formatMoney(total.yearlyCents)}
                    </strong>{" "}
                    <span className="text-xs text-mist-500">/ year</span>
                  </span>
                </div>
                <div className="ml-[38px] mt-2.5 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="bar-fill h-full rounded-full"
                    style={{
                      width: `${Math.max(widthPct, 2)}%`,
                      background: `linear-gradient(90deg, ${meta.color}b3, ${meta.color})`,
                    }}
                  />
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
