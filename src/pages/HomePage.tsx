import type { Subscription, SubscriptionDraft } from "../types/subscription";
import type { PotentialSavings } from "../lib/calculations";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import EmptyState from "../components/EmptyState";
import SubscriptionList from "../components/SubscriptionList";
import CostOverview from "../components/CostOverview";
import YearlyLeak from "../components/YearlyLeak";
import BiggestLeaks from "../components/BiggestLeaks";
import CategoryBreakdown from "../components/CategoryBreakdown";
import CutSimulation from "../components/CutSimulation";
import SavingsSummary from "../components/SavingsSummary";
import ShareResult from "../components/ShareResult";
import AdSlot from "../components/AdSlot";
import Reveal from "../components/Reveal";
import { LockIcon } from "../components/icons";

interface HomePageProps {
  subscriptions: Subscription[];
  cutIds: ReadonlySet<string>;
  lastAddedId: string | null;
  totalMonthlyCents: number;
  totalYearlyCents: number;
  dailyCents: number;
  savings: PotentialSavings;
  onAdd: () => void;
  onUseExample: (draft: SubscriptionDraft) => void;
  onEdit: (sub: Subscription) => void;
  onRemove: (sub: Subscription) => void;
  onToggleCut: (id: string) => void;
  onClearRequest: () => void;
}

export default function HomePage({
  subscriptions,
  cutIds,
  lastAddedId,
  totalMonthlyCents,
  totalYearlyCents,
  dailyCents,
  savings,
  onAdd,
  onUseExample,
  onEdit,
  onRemove,
  onToggleCut,
  onClearRequest,
}: HomePageProps) {
  const hasSubs = subscriptions.length > 0;

  return (
    <>
      <Hero
        subscriptionCount={subscriptions.length}
        totalMonthlyCents={totalMonthlyCents}
        totalYearlyCents={totalYearlyCents}
        dailyCents={dailyCents}
        onAdd={onAdd}
      />

      <HowItWorks />

      {/* Calculator */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6" aria-label="Subscription calculator">
        {!hasSubs ? (
          <Reveal>
            <EmptyState onAdd={onAdd} onUseExample={onUseExample} />
          </Reveal>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Reveal>
                <SubscriptionList
                  subscriptions={subscriptions}
                  lastAddedId={lastAddedId}
                  onAdd={onAdd}
                  onEdit={onEdit}
                  onRemove={onRemove}
                  onClearRequest={onClearRequest}
                />
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <Reveal delay={120}>
                  <CostOverview
                    totalMonthlyCents={totalMonthlyCents}
                    totalYearlyCents={totalYearlyCents}
                    subscriptionCount={subscriptions.length}
                  />
                </Reveal>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Yearly leak insight */}
      {subscriptions.length >= 3 && (
        <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6" aria-label="Yearly leak">
          <YearlyLeak totalYearlyCents={totalYearlyCents} totalMonthlyCents={totalMonthlyCents} />
        </section>
      )}

      {/* Breakdowns */}
      {hasSubs && (
        <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6" aria-label="Spending breakdown">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal>
              <BiggestLeaks subscriptions={subscriptions} />
            </Reveal>
            <Reveal delay={110}>
              <CategoryBreakdown subscriptions={subscriptions} />
            </Reveal>
          </div>
        </section>
      )}

      {/* Neutral ad slot: after the breakdowns, before the cut simulation */}
      {hasSubs && (
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <AdSlot placement="between-sections" />
        </div>
      )}

      {/* Cut simulation + savings + snapshot + share */}
      {hasSubs && (
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6" aria-label="Cut simulation">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Reveal>
                <CutSimulation
                  subscriptions={subscriptions}
                  cutIds={cutIds}
                  onToggle={onToggleCut}
                />
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <div className="flex flex-col gap-4 lg:sticky lg:top-24">
                <Reveal delay={120}>
                  <SavingsSummary
                    totalMonthlyCents={totalMonthlyCents}
                    totalYearlyCents={totalYearlyCents}
                    subscriptionCount={subscriptions.length}
                    savings={savings}
                  />
                </Reveal>
                <Reveal delay={200}>
                  <ShareResult
                    totalYearlyCents={totalYearlyCents}
                    subscriptionCount={subscriptions.length}
                  />
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Trust note */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6" aria-label="Privacy">
        <Reveal>
          <div className="flex flex-col items-start gap-5 rounded-xl border border-white/[0.07] bg-pine-850/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mint-500/10 text-mint-400">
                <LockIcon size={19} />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold tracking-tight text-mist-50">
                  Your data stays yours.
                </h2>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-mist-400">
                  Your subscription data is stored locally in your browser and
                  isn't sent to a server.
                </p>
              </div>
            </div>
            <a
              href="#/privacy"
              className="shrink-0 text-sm font-medium text-mint-300 underline-offset-4 transition-colors hover:text-mint-200 hover:underline"
            >
              Read the privacy page →
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
