import type { Subscription } from "../types/subscription";
import { CATEGORY_MAP } from "../types/subscription";
import { calculateMonthlyCost, calculateYearlyCost } from "../lib/calculations";
import { formatMoney } from "../lib/format";
import { CategoryIcon, PencilIcon, TrashIcon } from "./icons";

interface SubscriptionCardProps {
  sub: Subscription;
  isNew: boolean;
  onEdit: () => void;
  onRemove: () => void;
}

export default function SubscriptionCard({ sub, isNew, onEdit, onRemove }: SubscriptionCardProps) {
  const monthlyCents = calculateMonthlyCost(sub);
  const yearlyCents = calculateYearlyCost(sub);
  const isFree = sub.price === 0;
  const meta = CATEGORY_MAP[sub.category];
  const isMonthly = sub.billingCycle === "monthly";

  const addedLabel = (() => {
    try {
      return new Date(sub.createdAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });
    } catch {
      return "";
    }
  })();

  return (
    <article
      id={`sub-${sub.id}`}
      className={`group rounded-xl border border-white/[0.07] bg-pine-850/80 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint-500/35 hover:shadow-card sm:p-5 ${
        isNew ? "card-enter" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3.5">
          <span
            className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
            style={{ background: `${meta.color}1c`, color: meta.color }}
            aria-hidden="true"
          >
            <CategoryIcon category={sub.category} size={19} />
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-display text-[17px] font-semibold tracking-tight text-mist-50">
              {sub.name}
            </h3>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-mist-500">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: meta.color }}
                  aria-hidden="true"
                />
                {meta.label}
              </span>
              <span aria-hidden="true">·</span>
              <span>{isMonthly ? "Billed monthly" : "Billed yearly"}</span>
            </p>
          </div>
        </div>

        <div className="shrink-0 text-right">
          {isFree ? (
            <span className="inline-flex items-center rounded-full border border-mint-500/40 bg-mint-500/10 px-3 py-1 text-[13px] font-semibold text-mint-300">
              Free
            </span>
          ) : (
            <>
              <p className="font-display text-lg font-bold leading-tight text-mist-50 tabular">
                {isMonthly ? formatMoney(monthlyCents) : formatMoney(yearlyCents)}
                <span className="text-[13px] font-medium text-mist-500">
                  {" "}
                  / {isMonthly ? "month" : "year"}
                </span>
              </p>
              <p className="mt-0.5 text-[13px] text-mist-500 tabular">
                {isMonthly
                  ? `${formatMoney(yearlyCents)} / year`
                  : `≈ ${formatMoney(monthlyCents)} / month`}
              </p>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3.5">
        <p className="text-xs text-mist-600">
          {isFree
            ? "$0 / year — counts toward your list, not your total"
            : addedLabel
              ? `Added ${addedLabel}`
              : "\u00A0"}
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Edit ${sub.name}`}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/10 px-3.5 text-[13px] font-medium text-mist-300 transition-colors hover:border-mint-500/50 hover:bg-mint-500/5 hover:text-mint-300 sm:h-9"
          >
            <PencilIcon size={13} />
            Edit
          </button>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${sub.name}`}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/10 px-3.5 text-[13px] font-medium text-mist-300 transition-colors hover:border-ember-500/50 hover:bg-ember-500/5 hover:text-ember-300 sm:h-9"
          >
            <TrashIcon size={13} />
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}
