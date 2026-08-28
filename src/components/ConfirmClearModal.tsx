import Modal from "./Modal";
import { TrashIcon } from "./icons";

interface ConfirmClearModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmClearModal({ open, onClose, onConfirm }: ConfirmClearModalProps) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="clear-data-title">
      <div className="p-6 sm:p-7">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-ember-500/12 text-ember-400">
          <TrashIcon size={20} />
        </span>
        <h2
          id="clear-data-title"
          className="mt-4 font-display text-xl font-bold tracking-tight text-mist-50"
        >
          Are you sure?
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-mist-400">
          This will permanently remove your saved subscriptions from this
          browser. This can't be undone.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-12 flex-1 rounded-full border border-white/12 text-sm font-medium text-mist-300 transition-colors hover:bg-white/5 hover:text-mist-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-12 flex-1 rounded-full bg-ember-500 text-sm font-semibold text-[#2d1105] transition-all hover:bg-ember-400 active:scale-[0.98]"
          >
            Clear data
          </button>
        </div>
      </div>
    </Modal>
  );
}
