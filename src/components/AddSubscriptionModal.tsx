import type { Subscription, SubscriptionDraft } from "../types/subscription";
import Modal from "./Modal";
import SubscriptionForm from "./SubscriptionForm";
import { XIcon } from "./icons";

interface AddSubscriptionModalProps {
  open: boolean;
  editing: Subscription | null;
  prefill: SubscriptionDraft | null;
  onClose: () => void;
  onSave: (draft: SubscriptionDraft) => void;
}

export default function AddSubscriptionModal({
  open,
  editing,
  prefill,
  onClose,
  onSave,
}: AddSubscriptionModalProps) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="subscription-modal-title">
      <div className="flex items-center justify-between p-6 pb-0 sm:p-7 sm:pb-0">
        <h2
          id="subscription-modal-title"
          className="font-display text-xl font-bold tracking-tight text-mist-50"
        >
          {editing ? "Edit subscription" : "Add a subscription"}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-mist-400 transition-colors hover:bg-white/5 hover:text-mist-100"
        >
          <XIcon size={18} />
        </button>
      </div>
      <SubscriptionForm
        key={editing?.id ?? "new"}
        initial={editing ?? prefill}
        submitLabel={editing ? "Save changes" : "Add subscription"}
        onSubmit={onSave}
        onCancel={onClose}
      />
    </Modal>
  );
}
