import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "../lib/analytics";
import { formatMoneyWhole } from "../lib/format";
import { CheckIcon, CopyIcon, ShareIcon } from "./icons";

interface ShareResultProps {
  totalYearlyCents: number;
  subscriptionCount: number;
}

function buildShareText(totalYearlyCents: number, count: number): string {
  const link =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}`
      : "";
  const text = `I found my subscription leak. I'm spending ${formatMoneyWhole(
    totalYearlyCents,
  )}/year on ${count} ${count === 1 ? "subscription" : "subscriptions"}. See what yours costs.`;
  return link ? `${text}\n\n${link}` : text;
}

export default function ShareResult({ totalYearlyCents, subscriptionCount }: ShareResultProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);

  const supportsShare = useMemo(
    () => typeof navigator !== "undefined" && typeof navigator.share === "function",
    [],
  );

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleShare = async () => {
    track("share_clicked");
    const text = buildShareText(totalYearlyCents, subscriptionCount);

    if (supportsShare) {
      try {
        await navigator.share({ title: "Subscription Leak", text });
        track("share_completed");
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return; // user dismissed the sheet
        /* otherwise fall through to clipboard */
      }
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      track("share_completed");
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable — nothing sensible left to do client-side */
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleShare}
        className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border text-[15px] font-semibold transition-all active:scale-[0.98] ${
          copied
            ? "border-mint-500/60 bg-mint-500/15 text-mint-300"
            : "border-mint-500/40 bg-mint-500/10 text-mint-300 hover:border-mint-500/60 hover:bg-mint-500/15"
        }`}
      >
        {copied ? (
          <>
            <CheckIcon size={16} strokeWidth={2.4} />
            Copied!
          </>
        ) : supportsShare ? (
          <>
            <ShareIcon size={16} />
            Share my results
          </>
        ) : (
          <>
            <CopyIcon size={16} />
            Copy result
          </>
        )}
      </button>
      <p className="mt-2.5 text-center text-xs text-mist-600">
        Shares only your totals — never subscription names.
      </p>
    </div>
  );
}
