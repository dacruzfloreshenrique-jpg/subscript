import AnimatedMoney from "./AnimatedMoney";
import { ArrowDownIcon, LockIcon, PlusIcon, SparkIcon } from "./icons";
import { scrollToSection } from "../hooks/useHashRoute";
import { formatMoneyOrZero } from "../lib/format";

interface HeroProps {
  subscriptionCount: number;
  totalMonthlyCents: number;
  totalYearlyCents: number;
  dailyCents: number;
  onAdd: () => void;
}

function LeakMeter({
  subscriptionCount,
  totalMonthlyCents,
  totalYearlyCents,
  dailyCents,
}: Omit<HeroProps, "onAdd">) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-pine-850/90 shadow-card">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint-400/50 to-transparent" />

      <div className="flex items-center justify-between px-5 pt-4">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-mist-500">
          Live leak meter
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-mint-400">
          <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-mint-400" />
          Live
        </span>
      </div>

      {/* faucet + falling drops */}
      <div className="relative mx-5 h-[104px]" aria-hidden="true">
        <svg
          className="absolute left-1/2 top-0 -translate-x-1/2"
          width="120"
          height="44"
          viewBox="0 0 120 44"
          fill="none"
        >
          <rect x="52" y="0" width="16" height="26" rx="4" fill="#1b3524" stroke="rgba(231,241,233,0.10)" />
          <rect x="44" y="8" width="32" height="7" rx="3.5" fill="#27492f" stroke="rgba(231,241,233,0.10)" />
          <rect x="47" y="26" width="26" height="13" rx="5" fill="#1b3524" stroke="rgba(231,241,233,0.12)" />
          <rect x="54" y="37" width="12" height="4" rx="2" fill="#122519" />
        </svg>
        <span className="drip-drop left-[calc(50%-4.5px)] top-[42px]">
          <span className="drip-drop-shape" />
        </span>
        <span className="drip-drop drip-drop--small left-[calc(50%-3px)] top-[42px]">
          <span className="drip-drop-shape" />
        </span>
        <span className="drip-ripple bottom-[12px] left-1/2" />
        <div className="absolute inset-x-6 bottom-4 h-px bg-gradient-to-r from-transparent via-mint-400/35 to-transparent" />
      </div>

      <div className="px-5 pb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist-500">
          Leaking per month
        </p>
        <p className="mt-1 font-display text-[2.9rem] font-bold leading-none tracking-tight text-mist-50 sm:text-[3.4rem]">
          <AnimatedMoney cents={totalMonthlyCents} format={formatMoneyOrZero} />
        </p>

        <div className="mt-5 grid grid-cols-3 divide-x divide-white/[0.07] border-t border-white/[0.07] pt-4">
          <div className="pr-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist-500">Yearly</p>
            <p className="mt-1 font-display text-lg font-semibold text-mist-100">
              <AnimatedMoney cents={totalYearlyCents} format={formatMoneyOrZero} />
            </p>
          </div>
          <div className="px-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist-500">Daily</p>
            <p className="mt-1 font-display text-lg font-semibold text-mist-100">
              <AnimatedMoney cents={dailyCents} format={formatMoneyOrZero} />
            </p>
          </div>
          <div className="pl-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist-500">Subs</p>
            <p className="mt-1 font-display text-lg font-semibold text-mist-100 tabular">
              {subscriptionCount}
            </p>
          </div>
        </div>

        <p className="mt-4 flex items-center gap-1.5 text-xs text-mist-500">
          <SparkIcon size={13} className="text-gold-400" />
          Updates live as you add subscriptions
        </p>
      </div>
    </div>
  );
}

export default function Hero(props: HeroProps) {
  const { subscriptionCount, onAdd } = props;

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-20">
        <div className="lg:col-span-7">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.22em] text-mint-400">
            The free subscription audit
            <span className="hidden h-px w-8 bg-mint-400/40 sm:inline-block" />
            <span className="text-mist-500">No sign-up · Data never leaves your browser</span>
          </p>

          <h1 className="mt-5 font-display text-[2.55rem] font-bold leading-[1.04] tracking-[-0.015em] text-mist-50 sm:text-5xl sm:leading-[1.05] lg:text-[3.45rem]">
            How much are your subscriptions{" "}
            <span className="relative inline-block whitespace-nowrap">
              really
              <svg
                className="absolute -bottom-1.5 left-0 h-[10px] w-full text-ember-400"
                viewBox="0 0 120 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3 9C33 3 81 3 117 6"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.85"
                />
              </svg>
            </span>{" "}
            costing you?
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist-400">
            Small subscriptions can quietly add up to thousands every year.
            Find your leak in seconds.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onAdd}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-mint-400 px-6 text-[15px] font-semibold text-pine-950 shadow-glow-mint transition-all hover:-translate-y-0.5 hover:bg-mint-300 active:translate-y-0 active:scale-[0.98]"
            >
              <PlusIcon size={16} strokeWidth={2.6} />
              {subscriptionCount > 0 ? "Add another subscription" : "Add your first subscription"}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("how-it-works")}
              className="group inline-flex h-12 items-center gap-2 rounded-full px-4 text-[15px] font-medium text-mist-300 transition-colors hover:text-mist-50"
            >
              See how it works
              <ArrowDownIcon
                size={15}
                className="text-mint-400 transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </button>
          </div>

          <p className="mt-6 flex items-center gap-2 text-[13px] text-mist-500">
            <LockIcon size={14} className="text-mint-500" />
            Private by design — everything is calculated and stored only in your browser.
          </p>
        </div>

        <div className="lg:col-span-5">
          <LeakMeter
            subscriptionCount={subscriptionCount}
            totalMonthlyCents={props.totalMonthlyCents}
            totalYearlyCents={props.totalYearlyCents}
            dailyCents={props.dailyCents}
          />
        </div>
      </div>
    </section>
  );
}
