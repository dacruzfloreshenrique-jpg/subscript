import { useEffect, useMemo, useState } from "react";
import type { Subscription, SubscriptionDraft } from "./types/subscription";
import { loadSubscriptions, makeId, saveSubscriptions } from "./lib/storage";
import {
  calculateDailyCost,
  calculatePotentialSavings,
  calculateTotalMonthlyCost,
  calculateTotalYearlyCost,
} from "./lib/calculations";
import { track } from "./lib/analytics";
import { useHashRoute } from "./hooks/useHashRoute";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileActionBar from "./components/MobileActionBar";
import AddSubscriptionModal from "./components/AddSubscriptionModal";
import ConfirmClearModal from "./components/ConfirmClearModal";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import PrivacyPage from "./pages/PrivacyPage";

interface ModalState {
  open: boolean;
  editing: Subscription | null;
  prefill: SubscriptionDraft | null;
}

const TITLES: Record<string, string> = {
  "/": "Subscription Leak — See How Much Your Subscriptions Really Cost",
  "/about": "About — Subscription Leak",
  "/privacy": "Privacy — Subscription Leak",
};

export default function App() {
  const route = useHashRoute();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(() => loadSubscriptions());
  const [cutIds, setCutIds] = useState<ReadonlySet<string>>(() => new Set());
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalState>({ open: false, editing: null, prefill: null });
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  /* persist on every change */
  useEffect(() => {
    saveSubscriptions(subscriptions);
  }, [subscriptions]);

  /* route-level side effects */
  useEffect(() => {
    track("page_view", { path: route });
    document.title = TITLES[route] ?? TITLES["/"];
    window.scrollTo(0, 0);
  }, [route]);

  const totalMonthlyCents = useMemo(() => calculateTotalMonthlyCost(subscriptions), [subscriptions]);
  const totalYearlyCents = useMemo(() => calculateTotalYearlyCost(subscriptions), [subscriptions]);
  const dailyCents = useMemo(() => calculateDailyCost(totalYearlyCents), [totalYearlyCents]);
  const savings = useMemo(
    () => calculatePotentialSavings(subscriptions, cutIds),
    [subscriptions, cutIds],
  );

  const openAdd = (prefill: SubscriptionDraft | null = null) =>
    setModal({ open: true, editing: null, prefill });

  const openEdit = (sub: Subscription) => setModal({ open: true, editing: sub, prefill: null });

  const closeModal = () => setModal({ open: false, editing: null, prefill: null });

  const handleSave = (draft: SubscriptionDraft) => {
    if (modal.editing) {
      const id = modal.editing.id;
      setSubscriptions((subs) => subs.map((s) => (s.id === id ? { ...s, ...draft } : s)));
      track("subscription_edited");
    } else {
      const sub: Subscription = {
        ...draft,
        id: makeId(),
        createdAt: new Date().toISOString(),
      };
      setSubscriptions((subs) => [...subs, sub]);
      setLastAddedId(sub.id);
      track("subscription_added");
      window.setTimeout(() => {
        if (window.innerWidth < 768) {
          document
            .getElementById(`sub-${sub.id}`)
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 140);
    }
    closeModal();
  };

  const handleRemove = (sub: Subscription) => {
    setSubscriptions((subs) => subs.filter((s) => s.id !== sub.id));
    setCutIds((prev) => {
      if (!prev.has(sub.id)) return prev;
      const next = new Set(prev);
      next.delete(sub.id);
      return next;
    });
    track("subscription_removed");
  };

  const handleToggleCut = (id: string) => {
    const cutting = !cutIds.has(id);
    const next = new Set(cutIds);
    if (cutting) next.add(id);
    else next.delete(id);
    setCutIds(next);
    if (cutting) track("cut_simulation_used");
  };

  const handleClearAll = () => {
    setSubscriptions([]);
    setCutIds(new Set());
    setLastAddedId(null);
    setConfirmClearOpen(false);
    track("clear_data");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <div className="bg-ambient" aria-hidden="true" />

      <Header
        route={route}
        hasSubscriptions={subscriptions.length > 0}
        onAdd={() => openAdd()}
      />

      <main className="flex-1 pb-14 md:pb-0">
        {route === "/about" ? (
          <AboutPage />
        ) : route === "/privacy" ? (
          <PrivacyPage />
        ) : (
          <HomePage
            subscriptions={subscriptions}
            cutIds={cutIds}
            lastAddedId={lastAddedId}
            totalMonthlyCents={totalMonthlyCents}
            totalYearlyCents={totalYearlyCents}
            dailyCents={dailyCents}
            savings={savings}
            onAdd={() => openAdd()}
            onUseExample={(draft) => openAdd(draft)}
            onEdit={openEdit}
            onRemove={handleRemove}
            onToggleCut={handleToggleCut}
            onClearRequest={() => setConfirmClearOpen(true)}
          />
        )}
      </main>

      <Footer route={route} />

      <MobileActionBar
        visible={subscriptions.length > 0}
        totalMonthlyCents={totalMonthlyCents}
        subscriptionCount={subscriptions.length}
        onAdd={() => openAdd()}
      />

      <AddSubscriptionModal
        open={modal.open}
        editing={modal.editing}
        prefill={modal.prefill}
        onClose={closeModal}
        onSave={handleSave}
      />

      <ConfirmClearModal
        open={confirmClearOpen}
        onClose={() => setConfirmClearOpen(false)}
        onConfirm={handleClearAll}
      />
    </div>
  );
}
