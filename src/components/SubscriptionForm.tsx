import { useRef, useState, type FormEvent } from "react";
import type {
  BillingCycle,
  Subscription,
  SubscriptionCategory,
  SubscriptionDraft,
} from "../types/subscription";
import { CATEGORIES } from "../types/subscription";
import {
  MAX_NAME_LENGTH,
  sanitizePriceInput,
  validateName,
  validatePrice,
} from "../lib/validation";
import { ChevronDownIcon } from "./icons";

interface SubscriptionFormProps {
  initial: Subscription | SubscriptionDraft | null;
  submitLabel: string;
  onSubmit: (draft: SubscriptionDraft) => void;
  onCancel: () => void;
}

export default function SubscriptionForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
}: SubscriptionFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [priceRaw, setPriceRaw] = useState(initial ? String(initial.price) : "");
  const [cycle, setCycle] = useState<BillingCycle>(initial?.billingCycle ?? "monthly");
  const [category, setCategory] = useState<SubscriptionCategory>(
    initial?.category ?? "other",
  );
  const [nameError, setNameError] = useState<string | null>(null);
  const [priceError, setPriceError] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const priceRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nErr = validateName(name);
    const pVal = validatePrice(priceRaw);
    setNameError(nErr);
    setPriceError(pVal.ok ? null : pVal.error);

    if (nErr) {
      nameRef.current?.focus();
      return;
    }
    if (!pVal.ok) {
      priceRef.current?.focus();
      return;
    }
    onSubmit({
      name: name.trim(),
      price: pVal.value,
      billingCycle: cycle,
      category,
    });
  };

  const inputBase =
    "h-12 w-full rounded-lg border bg-pine-900/80 text-[15px] text-mist-50 placeholder:text-mist-600 transition-colors focus:border-mint-500/60 focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-6 pt-2 sm:p-7 sm:pt-3">
      {/* Name */}
      <div>
        <div className="mb-1.5 flex items-baseline justify-between">
          <label htmlFor="sub-name" className="text-sm font-medium text-mist-200">
            Subscription name
          </label>
          <span className="font-mono text-[10px] text-mist-600 tabular">
            {name.length}/{MAX_NAME_LENGTH}
          </span>
        </div>
        <input
          ref={nameRef}
          id="sub-name"
          type="text"
          autoFocus
          autoComplete="off"
          maxLength={MAX_NAME_LENGTH}
          value={name}
          placeholder="e.g. Netflix"
          aria-invalid={nameError ? true : undefined}
          aria-describedby={nameError ? "sub-name-error" : undefined}
          onChange={(e) => {
            setName(e.target.value);
            if (nameError) setNameError(null);
          }}
          className={`${inputBase} px-4 ${nameError ? "border-ember-500/60" : "border-white/10"}`}
        />
        {nameError && (
          <p id="sub-name-error" role="alert" className="mt-1.5 text-[13px] text-ember-300">
            {nameError}
          </p>
        )}
      </div>

      {/* Price */}
      <div>
        <label htmlFor="sub-price" className="mb-1.5 block text-sm font-medium text-mist-200">
          Price
        </label>
        <div className="relative">
          <span
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-[15px] text-mist-500"
            aria-hidden="true"
          >
            $
          </span>
          <input
            ref={priceRef}
            id="sub-price"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="15.99"
            value={priceRaw}
            aria-invalid={priceError ? true : undefined}
            aria-describedby={priceError ? "sub-price-error" : "sub-price-hint"}
            onChange={(e) => {
              setPriceRaw(sanitizePriceInput(e.target.value));
              if (priceError) setPriceError(null);
            }}
            className={`${inputBase} pl-9 pr-24 ${
              priceError ? "border-ember-500/60" : "border-white/10"
            }`}
          />
          <span
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-mist-500"
            aria-hidden="true"
          >
            / {cycle === "monthly" ? "month" : "year"}
          </span>
        </div>
        {priceError ? (
          <p id="sub-price-error" role="alert" className="mt-1.5 text-[13px] text-ember-300">
            {priceError}
          </p>
        ) : (
          <p id="sub-price-hint" className="mt-1.5 text-xs text-mist-600">
            Decimals welcome · free subscriptions count as $0
          </p>
        )}
      </div>

      {/* Billing cycle */}
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-mist-200">Billing cycle</legend>
        <div className="grid grid-cols-2 gap-1 rounded-lg border border-white/10 bg-pine-900/60 p-1">
          {(["monthly", "yearly"] as const).map((value) => (
            <label key={value} className="cursor-pointer">
              <input
                type="radio"
                name="billing-cycle"
                value={value}
                checked={cycle === value}
                onChange={() => setCycle(value)}
                className="peer sr-only"
              />
              <span className="flex h-10 items-center justify-center rounded-md text-sm font-medium capitalize text-mist-400 transition-all hover:text-mist-200 peer-checked:bg-mint-400 peer-checked:font-semibold peer-checked:text-pine-950 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-mint-400">
                {value}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Category */}
      <div>
        <label htmlFor="sub-category" className="mb-1.5 block text-sm font-medium text-mist-200">
          Category
        </label>
        <div className="relative">
          <select
            id="sub-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as SubscriptionCategory)}
            className={`${inputBase} appearance-none px-4 pr-10 border-white/10`}
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value} className="bg-pine-900">
                {c.label}
              </option>
            ))}
          </select>
          <ChevronDownIcon
            size={16}
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-mist-500"
          />
        </div>
      </div>

      <div className="mt-1 flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-12 flex-1 rounded-full border border-white/12 text-sm font-medium text-mist-300 transition-colors hover:bg-white/5 hover:text-mist-100"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="h-12 flex-[1.5] rounded-full bg-mint-400 text-sm font-semibold text-pine-950 transition-all hover:bg-mint-300 active:scale-[0.98]"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
