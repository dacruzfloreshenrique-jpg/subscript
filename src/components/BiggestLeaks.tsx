import type { Subscription } from "../types/subscription";
import { CATEGORY_MAP } from "../types/subscription";
import { calculateMonthlyCost, calculateYearlyCost, getBiggestLeaks } from "../lib/calculations";
import { formatMoney } from "../lib/format";
import Reveal from "./Reveal";

interface BiggestLeaksProps {
  subscriptions: Subscription[];
}

export default function BiggestLeaks({ subscriptions }: BiggestLeaksProps) {
  const leaks = getBiggestLeaks(subscriptions, 5);
  const maxYearly = Math.max(1, ...leaks.map((s) => calculateYearlyCost(s)));

  return (
    <div
      className="rounded-xl border border-white/[0.07] bg-pine-850/70 p-5 sm:p-6"
      aria-labelledby="biggest-leaks-title"
    >
      <h2
        id="biggest-leaks-title"
        className="font-display text-xl font-bold tracking-tight text-mist-50 sm:text-2xl"
      >
        Where is your money going?
      </h2>
      <p className="mt-1 text-sm text-mist-500">Top subscriptions by yearly cost</p>

      <ol className="mt-4 divide-y divide-white/[0.05]">
        {leaks.map((sub, i) => {
          const yearly = calculateYearlyCost(sub);
          const monthly = calculateMonthlyCost(sub);
          const pct = (yearly / maxYearly) * 100;
          const meta = CATEGORY_MAP[sub.category];
          return (
            <li key={sub.id} className="py-4 first:pt-2 last:pb-1">
              <Reveal delay={i * 70}>
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex min-w-0 items-baseline gap-3">
                    <span className="w-6 shrink-0 font-mono text-xs font-semibold text-mist-600 tabular">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate text-[15px] font-semibold text-mist-100">
                      {sub.name}
                    </span>
                    <span className="hidden shrink-0 text-xs text-mist-500 sm:inline">
                      {meta.label}
                    </span>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="font-display text-[15px] font-bold text-mist-50 tabular">
                      {formatMoney(yearly)}
                    </span>
                    <span className="text-xs text-mist-500"> / year</span>
                    <span className="ml-2 hidden text-xs text-mist-600 tabular md:inline">
                      {formatMoney(monthly)} / mo
                    </span>
                  </div>
                </div>
                <div className="ml-9 mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="bar-fill h-full rounded-full"
                    style={{ width: `${Math.max(pct, 2)}%`, background: meta.color }}
                  />
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
