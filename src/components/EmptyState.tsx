import type { SubscriptionDraft } from "../types/subscription";
import { CATEGORY_MAP } from "../types/subscription";
import { PlusIcon } from "./icons";

export const EXAMPLE_SUBSCRIPTIONS: SubscriptionDraft[] = [
  { name: "Netflix", price: 15.99, billingCycle: "monthly", category: "entertainment" },
  { name: "Spotify", price: 11.99, billingCycle: "monthly", category: "music" },
  { name: "ChatGPT", price: 20, billingCycle: "monthly", category: "software" },
];

interface EmptyStateProps {
  onAdd: () => void;
  onUseExample: (draft: SubscriptionDraft) => void;
}

export default function EmptyState({ onAdd, onUseExample }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-mint-500/25 bg-pine-850/50 p-6 sm:p-9">
      <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight text-mist-50 sm:text-[1.7rem]">
            Your subscriptions are empty.
          </h3>
          <p className="mt-2 text-mist-400">Let's find your leak.</p>
          <button
            type="button"
            onClick={onAdd}
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-mint-400 px-6 text-[15px] font-semibold text-pine-950 shadow-glow-mint transition-all hover:-translate-y-0.5 hover:bg-mint-300 active:translate-y-0 active:scale-[0.98]"
          >
            <PlusIcon size={16} strokeWidth={2.6} />
            Add your first subscription
          </button>
        </div>

        <div className="w-full md:max-w-[300px]">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-500">
            Or start from a common example
          </p>
          <div className="mt-3 flex flex-col gap-2">
            {EXAMPLE_SUBSCRIPTIONS.map((ex) => (
              <button
                key={ex.name}
                type="button"
                onClick={() => onUseExample(ex)}
                className="group flex items-center justify-between rounded-lg border border-white/[0.08] bg-pine-800/70 px-4 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-mint-500/40 hover:bg-pine-800"
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: CATEGORY_MAP[ex.category].color }}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-mist-100">{ex.name}</span>
                </span>
                <span className="text-sm font-semibold text-mist-300 tabular group-hover:text-mint-300">
                  ${ex.price.toFixed(2)}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-mist-500">
            Examples only — nothing is added until you confirm in the form.
          </p>
        </div>
      </div>
    </div>
  );
}
