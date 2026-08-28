import type { Subscription } from "../types/subscription";
import { calculateYearlyCost } from "../lib/calculations";
import { formatMoney } from "../lib/format";
import { ScissorsIcon } from "./icons";

interface CutSimulationProps {
  subscriptions: Subscription[];
  cutIds: ReadonlySet<string>;
  onToggle: (id: string) => void;
}

export default function CutSimulation({ subscriptions, cutIds, onToggle }: CutSimulationProps) {
  return (
    <div aria-labelledby="cut-simulation-title">
      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-ember-400">
        Cut simulation
      </p>
      <h2
        id="cut-simulation-title"
        className="mt-2 font-display text-2xl font-bold tracking-tight text-mist-50 sm:text-3xl"
      >
        What if you cut back?
      </h2>
      <p className="mt-2 max-w-md text-[15px] leading-relaxed text-mist-400">
        Select subscriptions you'd consider cancelling. Nothing is deleted —
        this is only a simulation.
      </p>

      <ul className="mt-6 flex flex-col gap-2.5">
        {subscriptions.map((sub) => {
          const cut = cutIds.has(sub.id);
          const yearly = calculateYearlyCost(sub);
          return (
            <li
              key={sub.id}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all duration-300 ${
                cut
                  ? "border-ember-500/45 bg-ember-500/[0.07]"
                  : "border-white/[0.07] bg-pine-850/70 hover:border-white/15"
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`truncate text-[15px] font-semibold transition-colors ${
                    cut ? "text-mist-400" : "text-mist-100"
                  }`}
                >
                  {sub.name}
                </p>
                <p className="mt-0.5 text-xs text-mist-500 tabular">
                  {formatMoney(yearly)} / year
                  {sub.price === 0 && " · free"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggle(sub.id)}
                aria-pressed={cut}
                aria-label={`${cut ? "Keep" : "Cut"} ${sub.name}`}
                className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-[13px] font-semibold transition-all active:scale-95 ${
                  cut
                    ? "border-ember-500/70 bg-ember-500/15 text-ember-300"
                    : "border-white/12 text-mist-300 hover:border-white/30 hover:text-mist-100"
                }`}
              >
                {cut && <ScissorsIcon size={13} />}
                {cut ? "Cut" : "Keep"}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
