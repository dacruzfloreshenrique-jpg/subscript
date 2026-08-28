import AnimatedMoney from "./AnimatedMoney";
import { PlusIcon } from "./icons";

interface MobileActionBarProps {
  visible: boolean;
  totalMonthlyCents: number;
  subscriptionCount: number;
  onAdd: () => void;
}

/** Sticky one-hand action bar for mobile once subscriptions exist. */
export default function MobileActionBar({
  visible,
  totalMonthlyCents,
  subscriptionCount,
  onAdd,
}: MobileActionBarProps) {
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="border-t border-white/[0.08] bg-pine-950/92 px-4 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-display text-xl font-bold leading-none text-mist-50">
              <AnimatedMoney cents={totalMonthlyCents} />
              <span className="text-xs font-medium text-mist-500"> /mo</span>
            </p>
            <p className="mt-1 text-[11px] text-mist-500 tabular">
              {subscriptionCount} {subscriptionCount === 1 ? "subscription" : "subscriptions"}
            </p>
          </div>
          <button
            type="button"
            onClick={onAdd}
            tabIndex={visible ? 0 : -1}
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-mint-400 px-5 text-sm font-semibold text-pine-950 shadow-glow-mint transition-transform active:scale-[0.97]"
          >
            <PlusIcon size={15} strokeWidth={2.6} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
