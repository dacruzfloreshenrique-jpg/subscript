import AnimatedMoney from "./AnimatedMoney";
import Reveal from "./Reveal";
import { DropletSolidIcon } from "./icons";
import { calculateDailyCost } from "../lib/calculations";
import { formatMoney } from "../lib/format";

interface YearlyLeakProps {
  totalYearlyCents: number;
  totalMonthlyCents: number;
}

export default function YearlyLeak({ totalYearlyCents, totalMonthlyCents }: YearlyLeakProps) {
  const dailyCents = calculateDailyCost(totalYearlyCents);

  return (
    <Reveal>
      <section
        aria-labelledby="yearly-leak-title"
        className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-pine-800 to-pine-850 shadow-card"
      >
        <span className="pointer-events-none absolute -bottom-14 -right-8 text-mint-400/[0.06]" aria-hidden="true">
          <DropletSolidIcon size={230} />
        </span>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint-400/40 to-transparent" />

        <div className="relative grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-ember-400">
              The yearly leak
            </p>
            <h2
              id="yearly-leak-title"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-mist-50 sm:text-4xl"
            >
              Your yearly leak
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-mist-400">
              Small charges feel harmless. Together, they can become a serious
              expense.
            </p>
          </div>

          <div className="lg:text-right">
            <p className="font-display text-[3.2rem] font-bold leading-none tracking-tight text-mint-300 sm:text-6xl">
              <AnimatedMoney cents={totalYearlyCents} />
            </p>
            <div className="mt-4 space-y-1 text-[15px] text-mist-300">
              <p>
                That's{" "}
                <strong className="font-semibold text-mist-50 tabular">
                  {formatMoney(totalMonthlyCents)}
                </strong>{" "}
                every month.
              </p>
              <p>
                <strong className="font-semibold text-mist-50 tabular">{formatMoney(dailyCents)}</strong>{" "}
                every day.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
