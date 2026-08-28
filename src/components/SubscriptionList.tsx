import type { Subscription } from "../types/subscription";
import SubscriptionCard from "./SubscriptionCard";
import { PlusIcon } from "./icons";

interface SubscriptionListProps {
  subscriptions: Subscription[];
  lastAddedId: string | null;
  onAdd: () => void;
  onEdit: (sub: Subscription) => void;
  onRemove: (sub: Subscription) => void;
  onClearRequest: () => void;
}

export default function SubscriptionList({
  subscriptions,
  lastAddedId,
  onAdd,
  onEdit,
  onRemove,
  onClearRequest,
}: SubscriptionListProps) {
  return (
    <div aria-labelledby="your-subscriptions-title">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2
            id="your-subscriptions-title"
            className="font-display text-2xl font-bold tracking-tight text-mist-50 sm:text-[1.7rem]"
          >
            Your subscriptions
          </h2>
          <p className="mt-1 text-sm text-mist-500 tabular">
            {subscriptions.length} {subscriptions.length === 1 ? "subscription" : "subscriptions"} tracked
          </p>
        </div>
        <button
          type="button"
          onClick={onClearRequest}
          className="shrink-0 rounded-lg px-3 py-2 text-xs font-medium text-mist-600 underline decoration-white/20 underline-offset-4 transition-colors hover:text-ember-300 hover:decoration-ember-400/60"
        >
          Clear all data
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {subscriptions.map((sub) => (
          <SubscriptionCard
            key={sub.id}
            sub={sub}
            isNew={sub.id === lastAddedId}
            onEdit={() => onEdit(sub)}
            onRemove={() => onRemove(sub)}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 text-[15px] font-medium text-mist-300 transition-all hover:border-mint-500/50 hover:bg-mint-500/[0.04] hover:text-mint-300"
      >
        <PlusIcon size={16} strokeWidth={2.4} />
        Add another subscription
      </button>
    </div>
  );
}
