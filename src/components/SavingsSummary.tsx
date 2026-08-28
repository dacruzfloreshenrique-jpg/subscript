import AnimatedMoney from "./AnimatedMoney";
import type { PotentialSavings } from "../lib/calculations";
import { calculateDailyCost } from "../lib/calculations";
import { formatMoney } from "../lib/format";

interface SavingsSummaryProps {
  totalMonthlyCents: number;
  totalYearlyCents: number;
  subscriptionCount: number;
  savings: PotentialSavings;
}

function savingsCopy(yearlySavingsCents: number, totalYearlyCents: number): string {
  if (yearlySavingsCents <= 0 || totalYearlyCents <= 0) {
    return "You haven't selected anything yet.";
  }
  const pct = (yearlySavingsCents / totalYearlyCents) * 100;
  if (pct <= 20) return "A small cut can still make a difference.";
  if (pct <= 40) return "That's a meaningful amount of savings.";
  if (pct <= 60) return "You could significantly reduce your subscription spending.";
  return "That's a major portion of your subscription spending.";
}

export default function SavingsSummary({
  totalMonthlyCents,
  totalYearlyCents,
  subscriptionCount,
  savings,
}: SavingsSummaryProps) {
  const dailyTotal = calculateDailyCost(totalYearlyCents);
  const hasCuts = savings.count > 0;

  return (
    <div className="flex flex-col gap-4">
      {/* Potential savings */}
      <div
        className={`relative overflow-hidden rounded-xl border p-6 transition-all duration-500 ${
          hasCuts
            ? "border-mint-500/40 bg-mint-900/40 shadow-glow-mint"
            : "border-white/[0.08] bg-pine-850/90"
        }`}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint-400/50 to-transparent" />
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-mint-400">
          Potential yearly savings
        </p>
        <p
          className={`mt-3 font-display text-[2.6rem] font-bold leading-none tracking-tight sm:text-5xl ${
            hasCuts ? "text-mint-300" : "text-mist-200"
          }`}
        >
          <AnimatedMoney cents={savings.yearlyCents} />
        </p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-mist-300">
          <span className="tabular">
            <strong className="font-semibold text-mist-100">{formatMoney(savings.monthlyCents)}</strong>{" "}
            / month
          </span>
          <span className="tabular">
            <strong className="font-semibold text-mist-100">{formatMoney(savings.dailyCents)}</strong>{" "}
            / day
          </span>
        </p>
        <p
          aria-live="polite"
          className="mt-4 border-t border-white/[0.07] pt-4 text-sm leading-relaxed text-mist-400"
        >
          {savingsCopy(savings.yearlyCents, totalYearlyCents)}
        </p>
      </div>

      {/* Snapshot */}
      <div className="rounded-xl border border-white/[0.08] bg-pine-850/90 p-6">
        <h3 className="font-display text-lg font-bold tracking-tight text-mist-50">
          Your Subscription Snapshot
        </h3>
        <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/[0.07] bg-white/[0.07]">
          {[
            { label: "Monthly", value: formatMoney(totalMonthlyCents) },
            { label: "Yearly", value: formatMoney(totalYearlyCents) },
            { label: "Daily", value: formatMoney(dailyTotal) },
            { label: "Subscriptions", value: String(subscriptionCount) },
          ].map((cell) => (
            <div key={cell.label} className="bg-pine-850 p-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-500">
                {cell.label}
              </dt>
              <dd className="mt-1.5 font-display text-xl font-semibold text-mist-50 tabular">
                {cell.value}
              </dd>
            </div>
          ))}
        </dl>

        {hasCuts && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-mint-500/35 bg-mint-500/10 px-4 py-3.5">
            <div>
              <p className="text-sm font-semibold text-mint-300">Potential savings</p>
              <p className="mt-0.5 text-xs text-mist-400 tabular">
                by cutting {savings.count} {savings.count === 1 ? "subscription" : "subscriptions"}
              </p>
            </div>
            <p className="shrink-0 font-display text-xl font-bold text-mint-300 tabular">
              {formatMoney(savings.yearlyCents)}
              <span className="text-xs font-medium text-mist-400"> / year</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
